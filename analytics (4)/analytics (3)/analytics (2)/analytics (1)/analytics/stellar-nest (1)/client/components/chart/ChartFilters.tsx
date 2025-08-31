import {
  FilterContainer,
  FilterHeader,
  FilterTitle,
  FilterBadge,
  ClearButton,
  FilterGrid,
  FieldContainer,
  FieldLabel,
  SelectField
} from "./ChartFilters.styles";

const fieldTypes = [
  'ORDER_ID', 'STATUS', 'CREATED_BY', 'PG_NAME', 'TXN_TYPE', 
  'JXN_TYPE', 'PAYMENT_MODE', 'AMOUNT', 'CHANNEL', 'SERVICE_ID', 'COUNTRY'
];

interface ChartFiltersProps {
  fieldType: string;
  activeFiltersCount: number;
  onFieldTypeChange: (value: string) => void;
  onClearFilters: () => void;
}

export default function ChartFilters({ 
  fieldType, 
  activeFiltersCount, 
  onFieldTypeChange, 
  onClearFilters 
}: ChartFiltersProps) {
  return (
    <FilterContainer>
      <FilterHeader>
        <FilterTitle>
          🔍 Filters
          {activeFiltersCount > 0 && (
            <FilterBadge>
              {activeFiltersCount} active
            </FilterBadge>
          )}
        </FilterTitle>
        <ClearButton onClick={onClearFilters}>
          Clear All
        </ClearButton>
      </FilterHeader>

      <FilterGrid>
        <FieldContainer>
          <FieldLabel>Field Type</FieldLabel>
          <SelectField
            value={fieldType}
            onChange={(e) => onFieldTypeChange(e.target.value)}
          >
            <option value="">Select Field</option>
            {fieldTypes.map(type => (
              <option key={type} value={type}>{type.replace('_', ' ')}</option>
            ))}
          </SelectField>
        </FieldContainer>
      </FilterGrid>
    </FilterContainer>
  );
}
