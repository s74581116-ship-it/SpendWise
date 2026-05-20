import { CATEGORIES } from '../../utils/constants';

const ExpenseFilters = ({ filters, onChange }) => {
  const handle = (name, value) => onChange({ ...filters, [name]: value });

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <input
        type="search"
        placeholder="Search notes..."
        value={filters.search}
        onChange={(e) => handle('search', e.target.value)}
        className="input-field"
      />
      <select
        value={filters.category}
        onChange={(e) => handle('category', e.target.value)}
        className="input-field"
      >
        <option value="">All categories</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <input
        type="date"
        value={filters.startDate}
        onChange={(e) => handle('startDate', e.target.value)}
        className="input-field"
        placeholder="From"
      />
      <input
        type="date"
        value={filters.endDate}
        onChange={(e) => handle('endDate', e.target.value)}
        className="input-field"
      />
    </div>
  );
};

export default ExpenseFilters;
