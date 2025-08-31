import { useEffect, useState } from "react";
import {
  DashboardContainer,
  DashboardTitle,
  HeaderSection,
  HeaderRow,
  ChartContainer,
  ChartFooter,
} from "./ErrorChart.styles";
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { format } from "date-fns";
import DashboardConfiguration from "./DashboardConfiguration";
import { FieldTypeSelect } from "./FieldTypeSelect";

interface OrderDataPoint {
  timestamp: string;
  time: string;
  ORDER_ID: string;
  STATUS: string;
  CREATED_BY: string;
  PG_NAME: string;
  TXN_TYPE: string;
  JXN_TYPE: string;
  PAYMENT_MODE: string;
  AMOUNT: string;
  CHANNEL: string;
  SERVICE_ID: string;
  COUNTRY: string;
  CREATED_DATE: string;
  orderCount: number;
}

interface ChartDataPoint {
  name: string;
  value: number;
  originalData?: OrderDataPoint;
  [key: string]: any; // For dynamic secondary field values
}

interface GraphConfiguration {
  id: string;
  name: string;
  primaryField: string;
  secondaryField?: string;
  chartType: ChartType;
  isActive: boolean;
}

type ChartType = "bar" | "area";

const sampleValues = {
  ORDER_ID: ["312", "313", "314", "315", "316"],
  STATUS: ["Pending", "Completed", "Failed", "Processing", "Cancelled"],
  CREATED_BY: ["Ravi", "John", "Sarah", "Mike", "Lisa"],
  PG_NAME: ["PAYPHI", "RAZORPAY", "STRIPE", "PAYPAL", "CASHFREE"],
  TXN_TYPE: ["Online", "Offline", "Card", "Net Banking"],
  JXN_TYPE: ["Payment", "Refund", "Chargeback", "Settlement"],
  PAYMENT_MODE: ["UPI", "Credit Card", "Debit Card", "Net Banking", "Wallet"],
  AMOUNT: ["1200", "500", "2000", "750", "1500", "300"],
  CHANNEL: ["Web", "Mobile", "API", "Admin Panel"],
  SERVICE_ID: ["SVC102", "SVC103", "SVC104", "SVC105", "SVC106"],
  COUNTRY: ["USA", "India", "UK", "Canada", "Australia"],
};

const generateSampleData = (): OrderDataPoint[] => {
  const data: OrderDataPoint[] = [];
  
  // Generate 100 sample data points for analysis
  for (let i = 0; i < 100; i++) {
    data.push({
      timestamp: new Date().toISOString(),
      time: format(new Date(), "HH:mm"),
      ORDER_ID: Math.floor(Math.random() * 1000).toString(),
      STATUS: sampleValues.STATUS[Math.floor(Math.random() * sampleValues.STATUS.length)],
      CREATED_BY: sampleValues.CREATED_BY[Math.floor(Math.random() * sampleValues.CREATED_BY.length)],
      PG_NAME: sampleValues.PG_NAME[Math.floor(Math.random() * sampleValues.PG_NAME.length)],
      TXN_TYPE: sampleValues.TXN_TYPE[Math.floor(Math.random() * sampleValues.TXN_TYPE.length)],
      JXN_TYPE: sampleValues.JXN_TYPE[Math.floor(Math.random() * sampleValues.JXN_TYPE.length)],
      PAYMENT_MODE: sampleValues.PAYMENT_MODE[Math.floor(Math.random() * sampleValues.PAYMENT_MODE.length)],
      AMOUNT: sampleValues.AMOUNT[Math.floor(Math.random() * sampleValues.AMOUNT.length)],
      CHANNEL: sampleValues.CHANNEL[Math.floor(Math.random() * sampleValues.CHANNEL.length)],
      SERVICE_ID: sampleValues.SERVICE_ID[Math.floor(Math.random() * sampleValues.SERVICE_ID.length)],
      COUNTRY: sampleValues.COUNTRY[Math.floor(Math.random() * sampleValues.COUNTRY.length)],
      CREATED_DATE: format(new Date(), "yyyy-MM-dd"),
      orderCount: Math.floor(Math.random() * 10) + 1,
    });
  }
  
  return data;
};

export default function ConfigurableChart() {
  const [rawData, setRawData] = useState<OrderDataPoint[]>([]);
  const loadDashboardConfigs = (): GraphConfiguration[] => {
    try {
      const raw = localStorage.getItem("dashboardConfigs");
      if (!raw) return [];
      const arr = JSON.parse(raw) as any[];
      if (!Array.isArray(arr)) return [];
      return arr.map((c: any, i: number) => {
        const primaryField =
          typeof c.primaryField === "string" && c.primaryField !== ""
            ? c.primaryField
            : "";
        const secondaryField =
          typeof c.secondaryField === "string" && c.secondaryField !== ""
            ? c.secondaryField
            : undefined;
        const typeStr = typeof c.type === "string" ? c.type.toLowerCase() : "";
        const chartType: ChartType = typeStr === "area" ? "area" : "bar";
        const isActive =
          typeof c.isActive === "boolean"
            ? (c.isActive && Boolean(primaryField))
            : Boolean(primaryField);
        return {
          id: c.id?.toString() || String(i + 1),
          name: c.title ?? c.name ?? `Graph ${i + 1}`,
          primaryField,
          secondaryField,
          chartType,
          isActive,
        } as GraphConfiguration;
      });
    } catch {
      return [];
    }
  };

  const [configurations, setConfigurations] = useState<GraphConfiguration[]>(
    loadDashboardConfigs(),
  );
  const [selectedConfigId, setSelectedConfigId] = useState<string>("");
  const [isFetching, setIsFetching] = useState<boolean>(false);

  useEffect(() => {
    const refresh = () => setConfigurations(loadDashboardConfigs());
    window.addEventListener("dashboard-configs-updated", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("dashboard-configs-updated", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  // Keep selection valid when configurations change; do not auto-select on first load
  useEffect(() => {
    const active = configurations.filter((c) => c.isActive);
    if (!active.length) {
      if (selectedConfigId !== "") setSelectedConfigId("");
      return;
    }
    // If nothing selected yet, wait for user action
    if (selectedConfigId === "") return;
    // If the selected config no longer exists or was deactivated, pick first active
    const stillExists = active.some((c) => c.id === selectedConfigId);
    if (!stillExists) setSelectedConfigId(active[0].id);
  }, [configurations, selectedConfigId]);

  // Store chart data for each active configuration
  const [configurationChartData, setConfigurationChartData] = useState<{ [configId: string]: ChartDataPoint[] }>({});

  useEffect(() => {
    const data = generateSampleData();
    setRawData(data);
  }, []);

  // Fetch new analytics when selection changes
  useEffect(() => {
    const selected = configurations.find((c) => c.id === selectedConfigId && c.isActive);
    if (!selected) return;

    const fetchAnalytics = async () => {
      setIsFetching(true);
      try {
        const params = new URLSearchParams();
        if (selected.primaryField) params.set("primaryField", selected.primaryField);
        if (selected.secondaryField) params.set("secondaryField", selected.secondaryField);
        params.set("chartType", selected.chartType);
        const res = await fetch(`/api/analytics?${params.toString()}`);
        if (res.ok) {
          const json = await res.json();
          if (Array.isArray(json)) {
            setRawData(json as any);
          } else {
            setRawData(generateSampleData());
          }
        } else {
          setRawData(generateSampleData());
        }
      } catch {
        setRawData(generateSampleData());
      } finally {
        setIsFetching(false);
      }
    };

    fetchAnalytics();
  }, [selectedConfigId, configurations]);


  useEffect(() => {
    const activeConfigs = configurations.filter(c => c.isActive);
    const newChartData: { [configId: string]: ChartDataPoint[] } = {};

    activeConfigs.forEach(config => {
      const primaryField = config.primaryField;
      const secondaryField = config.secondaryField;
      let transformedData: ChartDataPoint[];

      if (secondaryField) {
        // Grouped bar chart - each primary field gets its own group with bars for each secondary field
        const groupedData: { [primaryValue: string]: { [secondaryValue: string]: number } } = {};
        const allSecondaryValues = new Set<string>();

        // Collect all data points
        rawData.forEach((item) => {
          const primaryValue = item[primaryField as keyof OrderDataPoint]?.toString();
          const secondaryValue = item[secondaryField as keyof OrderDataPoint]?.toString();

          if (primaryValue && secondaryValue) {
            if (!groupedData[primaryValue]) {
              groupedData[primaryValue] = {};
            }

            groupedData[primaryValue][secondaryValue] = (groupedData[primaryValue][secondaryValue] || 0) + 1;
            allSecondaryValues.add(secondaryValue);
          }
        });

        // Convert to chart format where each primary value is a group
        transformedData = Object.entries(groupedData).map(([primaryValue, secondaryData]) => {
          const dataPoint: ChartDataPoint = {
            name: primaryValue,
            value: 0, // Not used in grouped charts
          };

          // Add each secondary field as a separate property
          Array.from(allSecondaryValues).forEach(secondaryValue => {
            dataPoint[secondaryValue] = secondaryData[secondaryValue] || 0;
          });

          return dataPoint;
        });
      } else {
        // Single field analysis
        const fieldValueCounts: { [key: string]: number } = {};

        const possibleValues = sampleValues[primaryField as keyof typeof sampleValues] || [];

        possibleValues.forEach((value) => {
          fieldValueCounts[value] = 0;
        });

        rawData.forEach((item) => {
          const fieldValue = item[primaryField as keyof OrderDataPoint]?.toString();
          if (fieldValue && fieldValueCounts.hasOwnProperty(fieldValue)) {
            fieldValueCounts[fieldValue] += 1;
          }
        });

        transformedData = Object.entries(fieldValueCounts).map(
          ([fieldValue, count]) => ({
            name: fieldValue,
            value: count,
            originalData: undefined,
          })
        );
      }

      newChartData[config.id] = transformedData;
    });

    setConfigurationChartData(newChartData);
  }, [rawData, configurations]);

  const activeConfig = configurations.find(c => c.isActive);
  
  const renderChartForConfig = (config: GraphConfiguration, data: ChartDataPoint[]) => {
    const chartProps = {
      data: data,
      margin: { top: 5, right: 30, left: 20, bottom: 5 },
    };

    const isGroupedChart = !!config.secondaryField;

    // Incompatible: Area chart does not support grouped (secondary field) data in this implementation
    if (isGroupedChart && config.chartType === "area") {
      return (
        <div className="flex items-center justify-center h-full text-red-600 text-sm">
          Area Chart is not supported for grouped data. Please switch to Bar Chart or remove the secondary field.
        </div>
      );
    }

    // Colors for different secondary field values
    const colors = [
      "#8b5cf6", "#f59e0b", "#10b981", "#ef4444", "#3b82f6",
      "#f97316", "#84cc16", "#ec4899", "#6366f1", "#14b8a6"
    ];

    switch (config.chartType) {
      case "bar":
        if (isGroupedChart) {
          // Grouped bar chart for field combinations
          const secondaryValues = data.length > 0
            ? Object.keys(data[0]).filter(key => key !== 'name' && key !== 'value' && key !== 'originalData')
            : [];

          return (
            <BarChart {...chartProps}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="name"
                stroke="#666"
                fontSize={12}
                tickMargin={8}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis stroke="#666" fontSize={12} tickMargin={8} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Legend />
              {secondaryValues.map((secondaryValue, index) => (
                <Bar
                  key={secondaryValue}
                  dataKey={secondaryValue}
                  fill={colors[index % colors.length]}
                  radius={[4, 4, 0, 0]}
                  strokeWidth={1}
                  minPointSize={2}
                />
              ))}
            </BarChart>
          );
        } else {
          // Single field analysis
          return (
            <BarChart {...chartProps}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="name"
                stroke="#666"
                fontSize={12}
                tickMargin={8}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis stroke="#666" fontSize={12} tickMargin={8} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Bar
                dataKey="value"
                fill="#8b5cf6"
                radius={[4, 4, 0, 0]}
                stroke="#7c3aed"
                strokeWidth={1}
                minPointSize={5}
              />
            </BarChart>
          );
        }

      case "area":
        return (
          <AreaChart {...chartProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" stroke="#666" fontSize={12} tickMargin={8} />
            <YAxis stroke="#666" fontSize={12} tickMargin={8} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#8b5cf6"
              fill="#8b5cf6"
              fillOpacity={0.3}
              strokeWidth={2}
            />
          </AreaChart>
        );

      default:
        return (
          <div className="flex items-center justify-center h-full text-gray-500">
            <span>Chart type not supported</span>
          </div>
        );
    }
  };

  return (
    <DashboardContainer>
      <HeaderSection>
        <HeaderRow>
          <DashboardTitle>Analytics Configuration</DashboardTitle>
          <div className="flex items-center gap-3">
            <div className="min-w-[220px]">
              <FieldTypeSelect
                value={selectedConfigId}
                onValueChange={(v) => setSelectedConfigId(v)}
                options={configurations
                  .filter((c) => c.isActive)
                  .map((c) => ({ value: c.id, label: c.name }))}
                placeholder="Select configuration..."
              />
            </div>
            <DashboardConfiguration />
          </div>
        </HeaderRow>
      </HeaderSection>

      {/* Render only the selected active configuration */}
      {configurations.filter(c => c.isActive).length > 0 && selectedConfigId ? (
        configurations
          .filter(c => c.isActive)
          .filter(c => c.id === selectedConfigId)
          .map(config => {
            const chartData = configurationChartData[config.id] || [];

            return (
              <div key={config.id} className="mb-6">
                <div className="mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">{config.name}</h3>
                </div>

                <ChartContainer>
                  <ResponsiveContainer width="100%" height="100%">
                    {renderChartForConfig(config, chartData)}
                  </ResponsiveContainer>
                </ChartContainer>

                <ChartFooter>
                  Configuration: {config.name} •
                  {config.secondaryField
                    ? ` Grouped by ${(config.primaryField ?? "").replace("_", " ")} with separate bars for each ${(config.secondaryField ?? "").replace("_", " ")}`
                    : ` Showing ${(config.primaryField ?? "").replace("_", " ")} analysis`} •
                  {config.chartType === "bar" ? "Bar Chart" : "Area Chart"}
                </ChartFooter>
              </div>
            );
          })
      ) : (
        <div className="flex items-center justify-center h-32 text-gray-500 border border-dashed border-gray-300 rounded-lg">
          <span>{configurations.filter(c=>c.isActive).length ? "Select a configuration to view" : "No configurations active. Click \"Configure Graph\" to activate configurations."}</span>
        </div>
      )}
    </DashboardContainer>
  );
}
