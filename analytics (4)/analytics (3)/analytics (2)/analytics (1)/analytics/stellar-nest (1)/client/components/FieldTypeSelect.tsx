import React, { useState, useRef, useEffect } from "react";
import styled from "@emotion/styled";
import { css } from "@emotion/react";

interface FieldTypeOption {
  value: string;
  label: string;
  description?: string;
  category?: string;
  icon?: string;
}

interface FieldTypeSelectProps {
  value: string;
  onValueChange: (value: string) => void;
  options?: FieldTypeOption[];
  placeholder?: string;
  className?: string;
  error?: boolean;
  errorText?: string;
}

const defaultFieldTypes: FieldTypeOption[] = [
  { value: "ORDER_ID", label: "Order ID" },
  { value: "STATUS", label: "Status" },
  { value: "CREATED_BY", label: "Created By" },
  { value: "PG_NAME", label: "Payment Gateway" },
  { value: "TXN_TYPE", label: "Transaction Type" },
  { value: "JXN_TYPE", label: "Junction Type" },
  { value: "PAYMENT_MODE", label: "Payment Mode" },
  { value: "AMOUNT", label: "Amount" },
  { value: "CHANNEL", label: "Channel" },
  { value: "SERVICE_ID", label: "Service ID" },
  { value: "COUNTRY", label: "Country" }
];

// Styled Components
const DropdownContainer = styled.div`
  position: relative;
`;

const TriggerButton = styled.button<{ isOpen: boolean; error?: boolean }>`
  display: flex;
  height: 2.25rem;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  border-radius: 0.5rem;
  border: 1px solid;
  background-color: white;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  transition: all 0.2s ease-in-out;
  cursor: pointer;

  border-color: ${props => props.error ? '#ef4444' : (props.isOpen ? '#3b82f6' : '#d1d5db')};
  box-shadow: ${props => props.isOpen
    ? '0 0 0 2px rgba(59, 130, 246, 0.2), 0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    : '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
  };

  &:hover {
    border-color: #93c5fd;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  }

  &:focus {
    outline: none;
    border-color: ${props => props.error ? '#ef4444' : '#3b82f6'};
    box-shadow: ${props => props.error ? '0 0 0 2px rgba(239, 68, 68, 0.2)' : '0 0 0 2px rgba(59, 130, 246, 0.2)'};
  }
`;

const TriggerContent = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const SelectedText = styled.span`
  font-weight: 500;
  color: #111827;
`;

const PlaceholderText = styled.span`
  color: #6b7280;
`;

const ChevronIcon = styled.svg<{ isOpen: boolean }>`
  height: 1rem;
  width: 1rem;
  color: #9ca3af;
  transition: transform 0.2s ease-in-out;
  transform: ${props => props.isOpen ? 'rotate(180deg)' : 'rotate(0deg)'};
`;

const DropdownMenu = styled.div`
  position: absolute;
  top: 100%;
  z-index: 50;
  margin-top: 0.25rem;
  width: 100%;
  border-radius: 0.5rem;
  border: 1px solid #e5e7eb;
  background-color: white;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
`;

const DropdownContent = styled.div`
  max-height: 15rem;
  overflow: auto;
  padding: 0.25rem 0;
`;

const OptionButton = styled.button<{ isSelected: boolean }>`
  display: flex;
  width: 100%;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  text-align: left;
  font-size: 0.875rem;
  transition: colors 0.15s ease-in-out;
  cursor: pointer;
  border: none;

  background-color: ${props => props.isSelected ? '#eff6ff' : 'transparent'};
  color: ${props => props.isSelected ? '#1e40af' : '#374151'};
  font-weight: ${props => props.isSelected ? '500' : '400'};

  &:hover {
    background-color: #f9fafb;
  }
`;


const OptionText = styled.span``;

const CheckIcon = styled.svg`
  margin-left: auto;
  height: 1rem;
  width: 1rem;
  color: #2563eb;
`;

const ClearButton = styled.button`
  display: flex;
  width: 100%;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  text-align: left;
  font-size: 0.875rem;
  transition: colors 0.15s ease-in-out;
  cursor: pointer;
  border: none;
  background-color: transparent;
  color: #6b7280;

  &:hover {
    background-color: #f9fafb;
  }
`;

const Divider = styled.div`
  border-top: 1px solid #f3f4f6;
  margin: 0.25rem 0;
`;

const ClearText = styled.span`
  font-style: italic;
`;

const ErrorText = styled.p`
  margin-top: 0.375rem;
  font-size: 0.75rem;
  color: #ef4444;
`;

export function FieldTypeSelect({
  value,
  onValueChange,
  options = defaultFieldTypes,
  placeholder = "Select field...",
  className,
  error,
  errorText
}: FieldTypeSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find(opt => opt.value === value);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (optionValue: string) => {
    onValueChange(optionValue);
    setIsOpen(false);
  };

  return (
    <DropdownContainer className={className} ref={dropdownRef}>
      <TriggerButton
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        isOpen={isOpen}
        error={error}
      >
        <TriggerContent>
          {selectedOption ? (
            <SelectedText>{selectedOption.label}</SelectedText>
          ) : (
            <PlaceholderText>{placeholder}</PlaceholderText>
          )}
        </TriggerContent>

        <ChevronIcon
          isOpen={isOpen}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </ChevronIcon>
      </TriggerButton>

      {isOpen && (
        <DropdownMenu>
          <DropdownContent>
            <ClearButton
              type="button"
              onClick={() => handleSelect('')}
            >
              <ClearText>Clear selection</ClearText>
            </ClearButton>

            <Divider />

            {options.map((option) => (
              <OptionButton
                key={option.value}
                type="button"
                onClick={() => handleSelect(option.value)}
                isSelected={value === option.value}
              >
                <OptionText>{option.label}</OptionText>
                {value === option.value && (
                  <CheckIcon fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </CheckIcon>
                )}
              </OptionButton>
            ))}
          </DropdownContent>
        </DropdownMenu>
      )}
      {errorText && <ErrorText>{errorText}</ErrorText>}
    </DropdownContainer>
  );
}
