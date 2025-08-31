import styled from "@emotion/styled";
import { css } from "@emotion/react";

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

  ${props => props.isActive ? css`
    background-color: #3b82f6;
    color: white;
    border-color: #3b82f6;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  ` : css`
    background-color: white;
    color: #374151;
    border-color: #d1d5db;

    &:hover {
      border-color: #3b82f6;
      background-color: #eff6ff;
      color: #1e40af;
    }
  `}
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
