import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FieldTypeSelect } from "./FieldTypeSelect";
import { GripVertical, Plus, Settings, Pencil, Trash2 } from "lucide-react";

interface ChartConfiguration {
  id: string;
  order: number;
  title: string;
  type: "Line" | "Pie" | "Bar" | "Area" | "GroupedBar" | "StackedBar";
  metrics: string;
  dimensions: string;
  primaryField?: string;
  secondaryField?: string;
  isActive: boolean;
}

const chartTypeOptions = [
  { value: "Line", label: "Line" },
  { value: "Pie", label: "Pie" },
  { value: "Bar", label: "Bar" },
  { value: "Area", label: "Area" },
  { value: "GroupedBar", label: "Grouped Bar" },
  { value: "StackedBar", label: "Stacked Bar" },
];

const metricsOptions = [
  "Revenue",
  "Sessions",
  "New Users",
  "Count",
  "Active Users",
  "Views",
];

const dimensionsOptions = [
  "Month",
  "Device Type",
  "Week",
  "Stage",
  "Date",
  "Category",
];

const STORAGE_KEY = "dashboardConfigs";

function loadConfigs(): ChartConfiguration[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ChartConfiguration[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveConfigs(configs: ChartConfiguration[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(configs));
  if (configs.length > 0) {
    localStorage.setItem("hasConfiguredDashboard", "true");
  }
  window.dispatchEvent(new Event("dashboard-configs-updated"));
}

export default function DashboardConfiguration() {
  const [isOpen, setIsOpen] = useState(false);
  const [configurations, setConfigurations] = useState<ChartConfiguration[]>(
    loadConfigs(),
  );

  useEffect(() => {
    saveConfigs(configurations.map((c, i) => ({ ...c, order: i + 1 })));
  }, [configurations]);

  const [newConfig, setNewConfig] = useState<Partial<ChartConfiguration>>({
    title: "",
    type: undefined,
    metrics: "",
    dimensions: "",
    primaryField: "",
    secondaryField: "",
  });

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [errors, setErrors] = useState<Partial<Record<"title"|"type"|"metrics"|"dimensions"|"primaryField"|"secondaryField", string>>>({});

  const sortedConfigurations = useMemo(
    () => [...configurations].sort((a, b) => a.order - b.order),
    [configurations],
  );

  const resetDraft = () => {
    setErrors({});
    setNewConfig({
      title: "",
      type: undefined,
      metrics: "",
      dimensions: "",
      primaryField: "",
      secondaryField: "",
    });
  };

  const validate = (cfg: Partial<ChartConfiguration>) => {
    const next: Partial<Record<"title"|"type"|"metrics"|"dimensions"|"primaryField"|"secondaryField", string>> = {};
    if (!cfg.title) next.title = "Title is required";
    if (!cfg.type) next.type = "Type is required";
    if (!cfg.metrics) next.metrics = "Metrics is required";
    if (!cfg.dimensions) next.dimensions = "Dimensions is required";

    // Disallow identical fields
    if (cfg.primaryField && cfg.secondaryField && cfg.primaryField === cfg.secondaryField) {
      next.primaryField = "Primary and Secondary cannot be the same";
      next.secondaryField = "Primary and Secondary cannot be the same";
    }

    // Unsupported chart types in current implementation
    if (cfg.type && (cfg.type === "Pie" || cfg.type === "Line" || cfg.type === "StackedBar")) {
      next.type = "Selected chart type is not supported";
    }

    // Area chart does not support grouped (secondary) field
    if (cfg.type === "Area" && cfg.secondaryField) {
      next.type = next.type || "Area Chart is not supported for grouped data";
      next.secondaryField = next.secondaryField || "Remove Secondary Field or choose Bar/Grouped Bar";
    }

    // GroupedBar requires a secondary field
    if (cfg.type === "GroupedBar" && (!cfg.secondaryField || cfg.secondaryField === "")) {
      next.secondaryField = "Secondary Field is required for Grouped Bar";
    }

    return next;
  };

  const handleAddConfiguration = () => {
    const nextErrors = validate(newConfig);
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    const config: ChartConfiguration = {
      id: Date.now().toString(),
      order: configurations.length + 1,
      title: newConfig.title!,
      type: (newConfig.type || "Bar") as ChartConfiguration["type"],
      metrics: newConfig.metrics!,
      dimensions: newConfig.dimensions!,
      primaryField: newConfig.primaryField,
      secondaryField: newConfig.secondaryField,
      isActive: true,
    };

    setConfigurations((prev) => [...prev, config]);
    resetDraft();
    setIsAddDialogOpen(false);
  };

  const onDragStart = (id: string) => setDraggingId(id);

  const onDropOn = (targetId: string) => {
    if (!draggingId || draggingId === targetId) return;
    setConfigurations((prev) => {
      const items = [...prev].sort((a, b) => a.order - b.order);
      const fromIndex = items.findIndex((c) => c.id === draggingId);
      const toIndex = items.findIndex((c) => c.id === targetId);
      if (fromIndex === -1 || toIndex === -1) return prev;
      const [moved] = items.splice(fromIndex, 1);
      items.splice(toIndex, 0, moved);
      return items.map((c, i) => ({ ...c, order: i + 1 }));
    });
    setDraggingId(null);
  };

  const openEdit = (cfg: ChartConfiguration) => {
    setErrors({});
    setEditingId(cfg.id);
    setIsEditDialogOpen(true);
    setNewConfig({
      title: cfg.title,
      type: cfg.type,
      metrics: cfg.metrics,
      dimensions: cfg.dimensions,
      primaryField: cfg.primaryField || "",
      secondaryField: cfg.secondaryField || "",
    });
  };

  const handleUpdate = () => {
    if (!editingId) return;
    const nextErrors = validate(newConfig);
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }
    setConfigurations((prev) =>
      prev.map((c) =>
        c.id === editingId
          ? {
              ...c,
              title: newConfig.title!,
              type: (newConfig.type || c.type) as ChartConfiguration["type"],
              metrics: newConfig.metrics!,
              dimensions: newConfig.dimensions!,
              primaryField: newConfig.primaryField,
              secondaryField: newConfig.secondaryField,
            }
          : c,
      ),
    );
    setIsEditDialogOpen(false);
    setEditingId(null);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="flex items-center gap-2">
          <Settings className="h-4 w-4" />
          Analytics Configuration
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Analytics Configuration</DialogTitle>
        </DialogHeader>

        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Graph</DialogTitle>
            </DialogHeader>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Title</label>
                <input
                  type="text"
                  value={newConfig.title || ""}
                  onChange={(e) => { setNewConfig((prev) => ({ ...prev, title: e.target.value })); setErrors((e0)=>({ ...e0, title: undefined })); }}
                  className={`w-full mt-1 px-3 py-2 border rounded-md ${errors.title ? 'border-red-500' : ''}`}
                />
                {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
              </div>

              <div>
                <label className="text-sm font-medium">Type</label>
                <FieldTypeSelect
                  value={(newConfig.type as string) || ""}
                  onValueChange={(value) => {
                    setNewConfig((prev) => ({
                      ...prev,
                      type: value as ChartConfiguration["type"],
                    }));
                    setErrors((e0)=>({ ...e0, type: undefined }));
                  }}
                  options={chartTypeOptions}
                  placeholder="Select type..."
                  error={!!errors.type}
                  errorText={errors.type}
                />
              </div>

              <div>
                <label className="text-sm font-medium">Metrics</label>
                <FieldTypeSelect
                  value={newConfig.metrics || ""}
                  onValueChange={(value) => { setNewConfig((prev) => ({ ...prev, metrics: value })); setErrors((e0)=>({ ...e0, metrics: undefined })); }}
                  options={metricsOptions.map((m) => ({ value: m, label: m }))}
                  placeholder="Select metrics..."
                  error={!!errors.metrics}
                  errorText={errors.metrics}
                />
              </div>

              <div>
                <label className="text-sm font-medium">Dimensions</label>
                <FieldTypeSelect
                  value={newConfig.dimensions || ""}
                  onValueChange={(value) => { setNewConfig((prev) => ({ ...prev, dimensions: value })); setErrors((e0)=>({ ...e0, dimensions: undefined })); }}
                  options={dimensionsOptions.map((d) => ({ value: d, label: d }))}
                  placeholder="Select dimensions..."
                  error={!!errors.dimensions}
                  errorText={errors.dimensions}
                />
              </div>

              <div>
                <label className="text-sm font-medium">Primary Field (Optional)</label>
                <FieldTypeSelect
                  value={newConfig.primaryField || ""}
                  onValueChange={(value) => { setNewConfig((prev) => ({ ...prev, primaryField: value })); setErrors((e0)=>({ ...e0, primaryField: undefined, secondaryField: undefined })); }}
                  placeholder="Select primary field..."
                  error={!!errors.primaryField}
                  errorText={errors.primaryField}
                />
              </div>

              <div>
                <label className="text-sm font-medium">Secondary Field (Optional)</label>
                <FieldTypeSelect
                  value={newConfig.secondaryField || ""}
                  onValueChange={(value) => { setNewConfig((prev) => ({ ...prev, secondaryField: value })); setErrors((e0)=>({ ...e0, secondaryField: undefined, primaryField: undefined })); }}
                  placeholder="Select secondary field..."
                  error={!!errors.secondaryField}
                  errorText={errors.secondaryField}
                />
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddConfiguration}>Add Graph</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <div className="flex-1 overflow-hidden flex flex-col">
          {sortedConfigurations.length > 0 && (
            <div className="flex items-center justify-end mb-4">
              <Button size="sm" className="flex items-center gap-2" onClick={() => { resetDraft(); setIsAddDialogOpen(true); }}>
                <Plus className="h-4 w-4" />
                Add Graph
              </Button>
            </div>
          )}

          {sortedConfigurations.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="border-2 border-dashed rounded-lg p-8 text-center space-y-4 w-full">
                <div className="text-gray-600">No graphs configured yet.</div>
                <Button className="mx-auto" onClick={() => { resetDraft(); setIsAddDialogOpen(true); }}>Add Graph</Button>
              </div>
            </div>
          ) : (
            <div className="border rounded-lg overflow-hidden flex-1 min-h-0">
              <div className="overflow-y-auto max-h-full">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="text-left py-3 px-4 font-medium">Drag</th>
                      <th className="text-left py-3 px-4 font-medium">Order</th>
                      <th className="text-left py-3 px-4 font-medium">Title</th>
                      <th className="text-left py-3 px-4 font-medium">Type</th>
                      <th className="text-left py-3 px-4 font-medium">Metrics</th>
                      <th className="text-left py-3 px-4 font-medium">Dimensions</th>
                      <th className="text-left py-3 px-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedConfigurations.map((config) => (
                      <tr
                        key={config.id}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => onDropOn(config.id)}
                        className={
                          draggingId === config.id
                            ? "border-b bg-blue-50"
                            : "border-b hover:bg-gray-50"
                        }
                      >
                        <td className="py-3 px-4">
                          <div
                            draggable
                            onDragStart={() => onDragStart(config.id)}
                            className="inline-flex items-center p-1 rounded hover:bg-gray-200 cursor-move"
                            aria-label="Drag to reorder"
                            title="Drag to reorder"
                          >
                            <GripVertical className="h-4 w-4 text-gray-500" />
                          </div>
                        </td>
                        <td className="py-3 px-4">{config.order}</td>
                        <td className="py-3 px-4">
                          <div className="font-medium">{config.title}</div>
                          {(config.primaryField || config.secondaryField) && (
                            <div className="text-xs text-gray-500">
                              {config.primaryField || ""}
                              {config.secondaryField && ` + ${config.secondaryField}`}
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-gray-100 rounded text-xs font-medium">
                            {config.type}
                          </span>
                        </td>
                        <td className="py-3 px-4">{config.metrics}</td>
                        <td className="py-3 px-4">{config.dimensions}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" onClick={() => openEdit(config)}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setConfigurations((prev) => prev.filter((c) => c.id !== config.id))}
                              aria-label="Delete configuration"
                            >
                              <Trash2 className="h-4 w-4 text-red-500" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Edit Graph</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Title</label>
                <input
                  type="text"
                  value={newConfig.title || ""}
                  onChange={(e) => { setNewConfig((p) => ({ ...p, title: e.target.value })); setErrors((e0)=>({ ...e0, title: undefined })); }}
                  className={`w-full mt-1 px-3 py-2 border rounded-md ${errors.title ? 'border-red-500' : ''}`}
                />
                {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
              </div>
              <div>
                <label className="text-sm font-medium">Type</label>
                <FieldTypeSelect
                  value={(newConfig.type as string) || ""}
                  onValueChange={(value) => { setNewConfig((p) => ({ ...p, type: value as ChartConfiguration["type"] })); setErrors((e0)=>({ ...e0, type: undefined })); }}
                  options={chartTypeOptions}
                  placeholder="Select type..."
                  error={!!errors.type}
                  errorText={errors.type}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Metrics</label>
                <FieldTypeSelect
                  value={newConfig.metrics || ""}
                  onValueChange={(value) => { setNewConfig((p) => ({ ...p, metrics: value })); setErrors((e0)=>({ ...e0, metrics: undefined })); }}
                  options={metricsOptions.map((m) => ({ value: m, label: m }))}
                  placeholder="Select metrics..."
                  error={!!errors.metrics}
                  errorText={errors.metrics}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Dimensions</label>
                <FieldTypeSelect
                  value={newConfig.dimensions || ""}
                  onValueChange={(value) => { setNewConfig((p) => ({ ...p, dimensions: value })); setErrors((e0)=>({ ...e0, dimensions: undefined })); }}
                  options={dimensionsOptions.map((d) => ({ value: d, label: d }))}
                  placeholder="Select dimensions..."
                  error={!!errors.dimensions}
                  errorText={errors.dimensions}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Primary Field (Optional)</label>
                <FieldTypeSelect
                  value={newConfig.primaryField || ""}
                  onValueChange={(v) => { setNewConfig((p) => ({ ...p, primaryField: v })); setErrors((e0)=>({ ...e0, primaryField: undefined, secondaryField: undefined })); }}
                  placeholder="Select primary field..."
                  error={!!errors.primaryField}
                  errorText={errors.primaryField}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Secondary Field (Optional)</label>
                <FieldTypeSelect
                  value={newConfig.secondaryField || ""}
                  onValueChange={(v) => { setNewConfig((p) => ({ ...p, secondaryField: v })); setErrors((e0)=>({ ...e0, secondaryField: undefined, primaryField: undefined })); }}
                  placeholder="Select secondary field..."
                  error={!!errors.secondaryField}
                  errorText={errors.secondaryField}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleUpdate}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <DialogFooter className="flex-shrink-0">
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => { saveConfigs(configurations.map((c, i) => ({ ...c, order: i + 1 }))); setIsOpen(false); }}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
