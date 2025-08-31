import {
  HeaderSection,
  HeaderRow,
  DashboardTitle,
  StatusContainer,
  StatusIndicator,
  StatusDot,
  StatusText,
  ControlButton,
  ViewAnalyticsButton
} from "./ChartHeader.styles";

interface ChartHeaderProps {
  isLive: boolean;
  timeRange: '15min' | '1hour' | 'custom';
  onToggleLive: () => void;
  onViewAnalytics: () => void;
}

export default function ChartHeader({ 
  isLive, 
  timeRange, 
  onToggleLive, 
  onViewAnalytics 
}: ChartHeaderProps) {
  return (
    <HeaderSection>
      <HeaderRow>
        <DashboardTitle>
          Order Analytics Dashboard
        </DashboardTitle>
        <StatusContainer>
          <StatusIndicator>
            <StatusDot 
              isLive={isLive} 
              isCustom={timeRange === 'custom'}
            />
            <StatusText>
              {timeRange === 'custom'
                ? 'Static'
                : isLive
                  ? 'Live'
                  : 'Paused'
              }
            </StatusText>
          </StatusIndicator>
          <ViewAnalyticsButton onClick={onViewAnalytics}>
            📊 View Analytics
          </ViewAnalyticsButton>
          {timeRange !== 'custom' && (
            <ControlButton onClick={onToggleLive}>
              {isLive ? 'Pause' : 'Resume'}
            </ControlButton>
          )}
        </StatusContainer>
      </HeaderRow>
    </HeaderSection>
  );
}
