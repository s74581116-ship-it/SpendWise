import { formatCurrency, formatDate } from '../../utils/formatCurrency';
import { CATEGORY_COLORS } from '../../utils/constants';

const ExpenseTable = ({ expenses, onEdit, onDelete }) => {
  if (!expenses.length) {
    return <p className="py-8 text-center text-zinc-500">No expenses found</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-white/10 text-zinc-400">
            <th className="pb-3 pr-4">Date</th>
            <th className="pb-3 pr-4">Category</th>
            <th className="pb-3 pr-4">Amount</th>
            <th className="pb-3 pr-4">Payment</th>
            <th className="pb-3 pr-4">Notes</th>
            <th className="pb-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((e) => (
            <tr key={e._id} className="border-b border-white/5">
              <td className="py-3 pr-4 whitespace-nowrap">{formatDate(e.date)}</td>
              <td className="py-3 pr-4" style={{ color: CATEGORY_COLORS[e.category] }}>
                {e.category}
              </td>
              <td className="py-3 pr-4 font-semibold whitespace-nowrap">
                {formatCurrency(e.amount)}
              </td>
              <td className="py-3 pr-4">{e.paymentMethod}</td>
              <td className="max-w-xs truncate py-3 pr-4">{e.notes || '-'}</td>
              <td className="py-3 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => onEdit(e)}
                  className="mr-3 text-sky-400 hover:underline"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(e._id)}
                  className="text-rose-400 hover:underline"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExpenseTable;
