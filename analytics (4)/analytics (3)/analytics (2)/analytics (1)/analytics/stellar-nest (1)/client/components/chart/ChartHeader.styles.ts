import styled from "@emotion/styled";

export const HeaderSection = styled.div`
  margin-bottom: 1.5rem;
`;

export const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
`;

export const DashboardTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1rem;
`;

export const StatusContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const StatusIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const StatusDot = styled.div<{ isLive: boolean; isCustom: boolean }>`
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  ${props => props.isCustom 
    ? 'background-color: #f97316;' 
    : props.isLive 
      ? 'background-color: #10b981; animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;' 
      : 'background-color: #6b7280;'
  }
  
  @keyframes pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: .5;
    }
  }
`;

export const StatusText = styled.span`
  font-size: 0.875rem;
  color: #4b5563;
`;

export const ControlButton = styled.button`
  padding: 0.25rem 0.75rem;
  font-size: 0.875rem;
  background-color: #3b82f6;
  color: white;
  border: none;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: background-color 0.2s ease-in-out;

  &:hover {
    background-color: #2563eb;
  }
`;

export const ViewAnalyticsButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  border: 1px solid;
  font-weight: 500;
  font-size: 0.875rem;
  transition: all 0.2s ease-in-out;
  cursor: pointer;
  background-color: #000000;
  color: white;
  border-color: #000000;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);

  &:hover {
    background-color: #1f2937;
    border-color: #1f2937;
  }
`;
