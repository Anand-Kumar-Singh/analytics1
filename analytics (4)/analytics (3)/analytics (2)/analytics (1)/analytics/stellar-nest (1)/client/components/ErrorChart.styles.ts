import styled from "@emotion/styled";
import { css } from "@emotion/react";

// Main Container
export const DashboardContainer = styled.div`
  width: 100%;
  max-width: 96rem;
  margin: 0 auto;
  padding: 1.5rem;
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
    0 4px 6px -2px rgba(0, 0, 0, 0.05);
`;

export const DashboardTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1rem;
`;

// Header Section
export const HeaderSection = styled.div`
  margin-bottom: 1.5rem;
`;

export const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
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
  ${(props) =>
    props.isCustom
      ? "background-color: #f97316;"
      : props.isLive
      ? "background-color: #10b981; animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;"
      : "background-color: #6b7280;"}

  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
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
  background-color: #475569;
  color: white;
  border: none;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: background-color 0.2s ease-in-out;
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
  background-color: #475569;
  color: white;
  border-color: #475569;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
`;

// Filter Section
export const FilterContainer = styled.div`
  margin-bottom: 1.5rem;
  padding: 1rem;
  background-color: #f9fafb;
  border-radius: 0.5rem;
  border: 1px solid #e5e7eb;
`;

export const FilterHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
`;

export const FilterTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 500;
  color: #1f2937;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
`;

export const FilterBadge = styled.span`
  background-color: #dbeafe;
  color: #1e40af;
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
  border-radius: 9999px;
`;

export const ClearButton = styled.button`
  font-size: 0.875rem;
  color: #dc2626;
  background: none;
  border: none;
  text-decoration: underline;
  cursor: pointer;

  &:hover {
    color: #b91c1c;
  }
`;

export const FilterGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;

  @media (min-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const FieldContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-width: 250px;
`;

export const FieldLabel = styled.label`
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
`;

export const SelectField = styled.select`
  width: 100%;
  padding: 0.5rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  background-color: white;

  &:focus {
    outline: none;
    ring: 2px solid #3b82f6;
    border-color: #3b82f6;
  }
`;

// Time Range Section
export const TimeRangeSection = styled.div`
  margin-bottom: 1.5rem;
`;

export const SectionTitle = styled.h3`
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
  margin-bottom: 0.75rem;
`;

export const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
  justify-content: space-between;
  align-items: center;
`;

export const TimeRangeButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const TimeRangeButton = styled.button<{ isActive: boolean }>`
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  border: 1px solid;
  font-weight: 500;
  font-size: 0.875rem;
  transition: all 0.2s ease-in-out;
  cursor: pointer;

  ${(props) =>
    props.isActive
      ? css`
          background-color: #475569;
          color: white;
          border-color: #475569;
          box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
        `
      : css`
          background-color: white;
          color: #374151;
          border-color: #d1d5db;
        `}
`;

// Date Picker Section
export const DatePickerContainer = styled.div`
  display: inline-block;
  padding: 0.75rem;
  background-color: #eff6ff;
  border-radius: 0.5rem;
  border: 1px solid #bfdbfe;
`;

export const DatePickerRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const DateLabel = styled.label`
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
`;

export const DateInput = styled.input`
  padding: 0.5rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  font-size: 0.875rem;

  &:focus {
    outline: none;
    ring: 2px solid #3b82f6;
    border-color: #3b82f6;
  }
`;

// Chart Type Section
export const ChartTypeSection = styled.div`
  margin-bottom: 1.5rem;
`;

export const ChartTypeButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: flex-start;
`;

export const ChartTypeButton = styled.button<{ isActive: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  border: 1px solid;
  font-weight: 500;
  font-size: 0.875rem;
  transition: all 0.2s ease-in-out;
  cursor: pointer;

  ${(props) =>
    props.isActive
      ? css`
          background-color: #475569;
          color: white;
          border-color: #475569;
        `
      : css`
          background-color: white;
          color: #475569;
          border-color: #374151;
        `}
`;

// Chart Container
export const ChartContainer = styled.div`
  height: 24rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  padding: 1rem;
  background-color: white;
`;

// Footer
export const ChartFooter = styled.div`
  margin-top: 1rem;
  font-size: 0.875rem;
  color: #6b7280;
  text-align: center;
`;
