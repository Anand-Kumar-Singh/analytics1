import { format } from "date-fns";
import {
  TimeRangeSection,
  SectionTitle,
  ButtonRow,
  TimeRangeButtonGroup,
  TimeRangeButton,
  ViewAnalyticsButton,
  DatePickerContainer,
  DatePickerRow,
  DateLabel,
  DateInput
} from "./TimeRangeSelector.styles";

interface TimeRangeSelectorProps {
  timeRange: '15min' | '1hour' | 'custom';
  selectedDate: string;
  onTimeRangeChange: (range: '15min' | '1hour' | 'custom') => void;
  onDateChange: (date: string) => void;
  onViewAnalytics: () => void;
}

export default function TimeRangeSelector({ 
  timeRange, 
  selectedDate, 
  onTimeRangeChange, 
  onDateChange, 
  onViewAnalytics 
}: TimeRangeSelectorProps) {
  return (
    <TimeRangeSection>
      <SectionTitle>Time Range</SectionTitle>
      <ButtonRow>
        <TimeRangeButtonGroup>
          <TimeRangeButton
            onClick={() => onTimeRangeChange('15min')}
            isActive={timeRange === '15min'}
          >
            📅 Last 15 Min
          </TimeRangeButton>
          <TimeRangeButton
            onClick={() => onTimeRangeChange('1hour')}
            isActive={timeRange === '1hour'}
          >
            🕐 Last 1 Hour
          </TimeRangeButton>
          <TimeRangeButton
            onClick={() => onTimeRangeChange('custom')}
            isActive={timeRange === 'custom'}
          >
            📆 Select Custom Date
          </TimeRangeButton>
        </TimeRangeButtonGroup>
        <ViewAnalyticsButton onClick={onViewAnalytics}>
          📊 View Analytics
        </ViewAnalyticsButton>
      </ButtonRow>

      {/* Date Picker - shown when custom is selected */}
      {timeRange === 'custom' && (
        <DatePickerContainer>
          <DatePickerRow>
            <DateLabel>📆 Select Date:</DateLabel>
            <DateInput
              type="date"
              value={selectedDate}
              max={format(new Date(), 'yyyy-MM-dd')}
              onChange={(e) => onDateChange(e.target.value)}
            />
          </DatePickerRow>
        </DatePickerContainer>
      )}
    </TimeRangeSection>
  );
}
