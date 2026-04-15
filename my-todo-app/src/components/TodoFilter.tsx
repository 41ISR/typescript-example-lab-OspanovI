import { FilterType } from '../App';

interface TodoFilterProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

function TodoFilter({ currentFilter, onFilterChange }: TodoFilterProps) {
  const filters: { label: string; value: FilterType }[] = [
    { label: 'Все', value: 'all' },
    { label: 'Активные', value: 'active' },
    { label: 'Завершённые', value: 'completed' },
  ];

  return (
    <div className="filter-buttons">
      {filters.map(({ label, value }) => (
        <button
          key={value}
          className={`btn btn-filter ${
            currentFilter === value ? 'active' : ''
          }`}
          onClick={() => onFilterChange(value)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default TodoFilter;
