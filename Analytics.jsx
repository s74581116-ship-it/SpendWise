import { useState, useEffect } from 'react';
import { CATEGORIES, PAYMENT_METHODS } from '../../utils/constants';

const defaultForm = {
  amount: '',
  category: 'Food',
  date: new Date().toISOString().split('T')[0],
  paymentMethod: 'UPI',
  notes: '',
};

const ExpenseForm = ({ initial, onSubmit, onCancel }) => {
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initial) {
      setForm({
        amount: String(initial.amount),
        category: initial.category,
        date: new Date(initial.date).toISOString().split('T')[0],
        paymentMethod: initial.paymentMethod,
        notes: initial.notes || '',
      });
    } else {
      setForm(defaultForm);
    }
  }, [initial]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.amount || Number(form.amount) <= 0) {
      setError('Enter a valid amount');
      return;
    }
    setLoading(true);
    try {
      await onSubmit({
        amount: Number(form.amount),
        category: form.category,
        date: new Date(form.date).toISOString(),
        paymentMethod: form.paymentMethod,
        notes: form.notes,
      });
      if (!initial) setForm(defaultForm);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <p className="rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-400">{error}</p>
      )}

      <div>
        <label className="mb-1 block text-xs text-zinc-400">Amount (₹)</label>
        <input
          type="number"
          name="amount"
          min="0"
          step="1"
          value={form.amount}
          onChange={handleChange}
          className="input-field text-lg"
          placeholder="0"
          required
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs text-zinc-400">Category</label>
          <select name="category" value={form.category} onChange={handleChange} className="input-field">
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs text-zinc-400">Payment</label>
          <select
            name="paymentMethod"
            value={form.paymentMethod}
            onChange={handleChange}
            className="input-field"
          >
            {PAYMENT_METHODS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs text-zinc-400">Date</label>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="input-field"
          required
        />
      </div>

      <div>
        <label className="mb-1 block text-xs text-zinc-400">Notes</label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          rows={2}
          className="input-field resize-none"
          placeholder="Optional note..."
        />
      </div>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-ghost w-full sm:w-auto">
            Cancel
          </button>
        )}
        <button type="submit" disabled={loading} className="btn-primary w-full sm:w-auto">
          {loading ? 'Saving...' : initial ? 'Update' : 'Add Expense'}
        </button>
      </div>
    </form>
  );
};

export default ExpenseForm;
