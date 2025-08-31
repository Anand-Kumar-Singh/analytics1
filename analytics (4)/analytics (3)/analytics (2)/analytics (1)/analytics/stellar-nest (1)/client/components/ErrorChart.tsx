import { useEffect, useState } from "react";
import {
  DashboardContainer,
  DashboardTitle,
  HeaderSection,
  HeaderRow,
  StatusContainer,
  StatusIndicator,
  StatusDot,
  StatusText,
  ControlButton,
  ViewAnalyticsButton,
  FieldContainer,
  TimeRangeSection,
  SectionTitle,
  ButtonRow,
  TimeRangeButtonGroup,
  TimeRangeButton,
  DatePickerContainer,
  DatePickerRow,
  DateLabel,
  DateInput,
  ChartTypeSection,
  ChartTypeButtonGroup,
  ChartTypeButton,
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
} from "recharts";
import {
  format,
  subMinutes,
  parseISO,
  addMinutes,
  addHours,
  startOfDay,
  endOfDay,
} from "date-fns";
import { FieldTypeSelect } from "./FieldTypeSelect";
import ConfigurableChart from "./ConfigurableChart";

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
  orderCount: number; // For chart visualization
}

interface FilterState {
  fieldType: string;
  timeRange: "15min" | "1hour" | "custom";
  selectedDate: string;
}

interface ChartDataPoint {
  name: string;
  value: number;
  originalData?: OrderDataPoint;
}


type ChartType = "bar" | "area";

const fieldTypes = [
  "ORDER_ID",
  "STATUS",
  "CREATED_BY",
  "PG_NAME",
  "TXN_TYPE",
  "JXN_TYPE",
  "PAYMENT_MODE",
  "AMOUNT",
  "CHANNEL",
  "SERVICE_ID",
  "COUNTRY",
];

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

const generateOrderData = (
  timeRange: "15min" | "1hour" | "custom" = "15min",
  selectedDate?: string
): OrderDataPoint[] => {
  const data: OrderDataPoint[] = [];
  const now = new Date();

  let dataPoints: number;
  let timeInterval: "minutes" | "hours";
  let formatPattern: string;
  let startTime: Date;
  let endTime: Date;

  switch (timeRange) {
    case "15min":
      dataPoints = 15;
      timeInterval = "minutes";
      formatPattern = "HH:mm";
      endTime = now;
      startTime = subMinutes(now, 14);
      break;
    case "1hour":
      dataPoints = 12;
      timeInterval = "minutes";
      formatPattern = "HH:mm";
      endTime = now;
      startTime = subMinutes(now, 55);
      break;
    case "custom":
      if (!selectedDate) {
        dataPoints = 15;
        timeInterval = "minutes";
        formatPattern = "HH:mm";
        endTime = now;
        startTime = subMinutes(now, 14);
      } else {
        const selectedDay = parseISO(selectedDate);
        const today = startOfDay(new Date());
        const selectedDayStart = startOfDay(selectedDay);

        startTime = selectedDayStart;

        if (selectedDayStart.getTime() === today.getTime()) {
          endTime = now;
          const hoursFromMidnight = Math.ceil(
            (now.getTime() - startTime.getTime()) / (1000 * 60 * 60)
          );
          dataPoints = Math.max(1, hoursFromMidnight);
        } else if (selectedDayStart.getTime() < today.getTime()) {
          endTime = endOfDay(selectedDay);
          dataPoints = 24;
        } else {
          dataPoints = 15;
          timeInterval = "minutes";
          formatPattern = "HH:mm";
          endTime = now;
          startTime = subMinutes(now, 14);
          break;
        }
        timeInterval = "hours";
        formatPattern = "HH:mm";
      }
      break;
    default:
      dataPoints = 15;
      timeInterval = "minutes";
      formatPattern = "HH:mm";
      endTime = now;
      startTime = subMinutes(now, 14);
      break;
  }

  for (let i = 0; i < dataPoints; i++) {
    let timestamp: Date;

    if (timeRange === "custom" && selectedDate) {
      timestamp = addHours(startTime, i);
    } else if (timeRange === "1hour") {
      timestamp = addMinutes(startTime, i * 5);
    } else {
      timestamp = addMinutes(startTime, i);
    }

    const baseOrders = Math.floor(Math.random() * 5) + 1;
    const spike = Math.random() < 0.3 ? Math.floor(Math.random() * 10) : 0;
    const orderCount = baseOrders + spike;

    data.push({
      timestamp: timestamp.toISOString(),
      time: format(timestamp, formatPattern),
      ORDER_ID: Math.floor(Math.random() * 1000).toString(),
      STATUS:
        sampleValues.STATUS[
          Math.floor(Math.random() * sampleValues.STATUS.length)
        ],
      CREATED_BY:
        sampleValues.CREATED_BY[
          Math.floor(Math.random() * sampleValues.CREATED_BY.length)
        ],
      PG_NAME:
        sampleValues.PG_NAME[
          Math.floor(Math.random() * sampleValues.PG_NAME.length)
        ],
      TXN_TYPE:
        sampleValues.TXN_TYPE[
          Math.floor(Math.random() * sampleValues.TXN_TYPE.length)
        ],
      JXN_TYPE:
        sampleValues.JXN_TYPE[
          Math.floor(Math.random() * sampleValues.JXN_TYPE.length)
        ],
      PAYMENT_MODE:
        sampleValues.PAYMENT_MODE[
          Math.floor(Math.random() * sampleValues.PAYMENT_MODE.length)
        ],
      AMOUNT:
        sampleValues.AMOUNT[
          Math.floor(Math.random() * sampleValues.AMOUNT.length)
        ],
      CHANNEL:
        sampleValues.CHANNEL[
          Math.floor(Math.random() * sampleValues.CHANNEL.length)
        ],
      SERVICE_ID:
        sampleValues.SERVICE_ID[
          Math.floor(Math.random() * sampleValues.SERVICE_ID.length)
        ],
      COUNTRY:
        sampleValues.COUNTRY[
          Math.floor(Math.random() * sampleValues.COUNTRY.length)
        ],
      CREATED_DATE: format(timestamp, "yyyy-MM-dd"),
      orderCount,
    });
  }

  return data;
};

const chartTypeOptions = [
  { value: "bar", label: "Bar Chart" },
  { value: "area", label: "Area Chart" },
];

export default function ErrorChart() {
  const [rawData, setRawData] = useState<OrderDataPoint[]>([]);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [isLive, setIsLive] = useState(true);
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [filters, setFilters] = useState<FilterState>({
    fieldType: "",
    timeRange: "15min",
    selectedDate: "",
  });
  const [timeError, setTimeError] = useState<string>("");

  const validateTimeSelection = (timeRange: FilterState["timeRange"], selectedDate: string) => {
    if (timeRange === "custom") {
      if (!selectedDate) {
        setTimeError("Please select a date.");
        return false;
      }
      try {
        const selected = parseISO(selectedDate);
        const todayStart = startOfDay(new Date());
        if (selected.getTime() > todayStart.getTime()) {
          setTimeError("Selected date cannot be in the future.");
          return false;
        }
      } catch {
        setTimeError("Invalid date.");
        return false;
      }
    }
    setTimeError("");
    return true;
  };


  useEffect(() => {
    const updateData = () => {
      const generatedData = generateOrderData(
        filters.timeRange,
        filters.selectedDate
      );
      setRawData(generatedData);
    };

    updateData();

    const interval =
      isLive && filters.timeRange !== "custom"
        ? setInterval(updateData, 30000)
        : null;

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isLive, filters.timeRange, filters.selectedDate]);

  useEffect(() => {
    if (filters.fieldType && chartType === "area") {
      setChartType("bar");
    }
  }, [filters.fieldType, chartType]);

  useEffect(() => {
    let filtered = [...rawData];

    let transformedData: ChartDataPoint[];

    if (filters.fieldType) {
      const fieldValueCounts: { [key: string]: number } = {};

      const possibleValues =
        sampleValues[filters.fieldType as keyof typeof sampleValues] || [];

      possibleValues.forEach((value) => {
        fieldValueCounts[value] = 0;
      });

      filtered.forEach((item) => {
        const fieldValue =
          item[filters.fieldType as keyof OrderDataPoint]?.toString();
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
    } else {
      transformedData = filtered.map((item) => ({
        name: item.time,
        value: item.orderCount,
        originalData: item,
      }));
    }

    setChartData(transformedData);
  }, [rawData, filters]);

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    setFilters((prev) => {
      const newFilters = {
        ...prev,
        [key]: value,
      };

      if (key === "timeRange") {
        if (value === "custom") {
          const today = format(new Date(), "yyyy-MM-dd");
          if (!prev.selectedDate) newFilters.selectedDate = today;
          validateTimeSelection("custom", newFilters.selectedDate);
        } else {
          setTimeError("");
        }
      }

      if (key === "selectedDate") {
        validateTimeSelection(prev.timeRange, value);
      }

      return newFilters;
    });
  };

  const clearFilters = () => {
    setFilters({
      fieldType: "",
      timeRange: "15min",
      selectedDate: "",
    });
  };

  const handleViewAnalytics = () => {
    const ok = validateTimeSelection(filters.timeRange, filters.selectedDate);
    if (!ok) return;
    console.log("View Analytics clicked with current filters:", filters);
    console.log("Current chart data:", chartData);
  };

  const yAxisLabel = filters.fieldType ? "Count" : "Orders";
  const xAxisLabel = filters.fieldType
    ? filters.fieldType.replace("_", " ")
    : "Time";

  const getAvailableChartTypes = () => {
    if (filters.fieldType) {
      // When field is selected, only show bar chart
      return [{ value: "bar", label: "Bar Chart" }];
    }
    // When no field selected, show both options
    return chartTypeOptions;
  };

  // Get time range display text
  const getTimeRangeDisplay = () => {
    switch (filters.timeRange) {
      case "15min":
        return "Last 15 minutes";
      case "1hour":
        return "Last 1 hour";
      case "custom":
        if (filters.selectedDate) {
          return `Selected date: ${filters.selectedDate}`;
        }
        return "Custom date";
      default:
        return "Unknown range";
    }
  };

  const renderChart = () => {
    const chartProps = {
      data: chartData,
      margin: { top: 5, right: 30, left: 20, bottom: 5 },
    };

    const tooltipFormatter = (value: number, name: any, props: any) => {
      if (filters.fieldType) {
        return [
          value,
          "Count",
          `${filters.fieldType.replace("_", " ")}: ${props.payload?.name}`,
        ];
      } else {
        const original = props.payload?.originalData;
        return [
          value,
          "Orders",
          `Order ID: ${original?.ORDER_ID}`,
          `Status: ${original?.STATUS}`,
          `PG: ${original?.PG_NAME}`,
          `Payment: ${original?.PAYMENT_MODE}`,
          `Amount: $${original?.AMOUNT}`,
        ];
      }
    };

    switch (chartType) {
      case "bar":
        return (
          <BarChart {...chartProps}>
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
              labelFormatter={(value) => `${xAxisLabel}: ${value}`}
              formatter={tooltipFormatter}
            />
            <Bar
              dataKey="value"
              fill="#60a5fa"
              radius={[4, 4, 0, 0]}
              stroke="#3b82f6"
              strokeWidth={1}
              minPointSize={5}
            />
          </BarChart>
        );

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
              labelFormatter={(value) => `${xAxisLabel}: ${value}`}
              formatter={tooltipFormatter}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#60a5fa"
              fill="#60a5fa"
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
          <DashboardTitle>JOP Analytics</DashboardTitle>
          <StatusContainer>
            <StatusIndicator>
              <StatusDot
                isLive={isLive}
                isCustom={filters.timeRange === "custom"}
              />
              <StatusText>
                {filters.timeRange === "custom"
                  ? "Static"
                  : isLive
                  ? "Live"
                  : "Paused"}
              </StatusText>
            </StatusIndicator>
            {filters.timeRange !== "custom" && (
              <ControlButton onClick={() => setIsLive(!isLive)}>
                {isLive ? "Pause" : "Resume"}
              </ControlButton>
            )}
          </StatusContainer>
        </HeaderRow>

        {/* Time Range Selector */}
        <TimeRangeSection>
          <SectionTitle>Time Range</SectionTitle>
          <ButtonRow>
            <TimeRangeButtonGroup>
              <TimeRangeButton
                onClick={() => handleFilterChange("timeRange", "15min")}
                isActive={filters.timeRange === "15min"}
              >
                Last 15 Min
              </TimeRangeButton>
              <TimeRangeButton
                onClick={() => handleFilterChange("timeRange", "1hour")}
                isActive={filters.timeRange === "1hour"}
              >
                Last 1 Hour
              </TimeRangeButton>
              <TimeRangeButton
                onClick={() => handleFilterChange("timeRange", "custom")}
                isActive={filters.timeRange === "custom"}
              >
                Select Custom Date
              </TimeRangeButton>
            </TimeRangeButtonGroup>
            <ViewAnalyticsButton onClick={handleViewAnalytics}>
              View Analytics
            </ViewAnalyticsButton>
          </ButtonRow>

          {/* Date Picker - shown when custom is selected */}
          {filters.timeRange === "custom" && (
            <DatePickerContainer>
              <DatePickerRow>
                <DateLabel>Select Date:</DateLabel>
                <DateInput
                  type="date"
                  value={filters.selectedDate}
                  max={format(new Date(), "yyyy-MM-dd")}
                  onChange={(e) =>
                    handleFilterChange("selectedDate", e.target.value)
                  }
                />
              </DatePickerRow>
              {timeError && (
                <div className="text-red-600 text-xs mt-2">{timeError}</div>
              )}
            </DatePickerContainer>
          )}
        </TimeRangeSection>

        {/* Field Type Selector - moved below Time Range */}
        <TimeRangeSection>
          <SectionTitle>Field Type</SectionTitle>
          <FieldContainer>
            <FieldTypeSelect
              value={filters.fieldType}
              onValueChange={(value) => handleFilterChange("fieldType", value)}
              placeholder="Choose a field to analyze..."
            />
          </FieldContainer>
        </TimeRangeSection>

        {/* Chart Type Selector */}
        <ChartTypeSection>
          <SectionTitle>Chart Type</SectionTitle>
          <ChartTypeButtonGroup>
            {getAvailableChartTypes().map((option) => (
              <ChartTypeButton
                key={option.value}
                onClick={() => setChartType(option.value as ChartType)}
                isActive={chartType === option.value}
              >
                <span>{option.label}</span>
              </ChartTypeButton>
            ))}
          </ChartTypeButtonGroup>
        </ChartTypeSection>
      </HeaderSection>

      <ChartContainer>
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </ChartContainer>

      <ChartFooter>
        Last updated: {format(new Date(), "HH:mm:ss")} •
        {filters.fieldType
          ? ` Showing ${yAxisLabel} by ${xAxisLabel}`
          : ` Showing time-based data (${getTimeRangeDisplay()})`}{" "}
        •
        {getAvailableChartTypes().find((opt) => opt.value === chartType)?.label}
      </ChartFooter>
    </DashboardContainer>
  );
}

export function MainAnalyticsDashboard() {
  return (
    <div className="space-y-6">
      <ErrorChart />
      <ConfigurableChart />
    </div>
  );
}
