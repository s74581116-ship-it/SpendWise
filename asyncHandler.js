import mongoose from 'mongoose';

export const CATEGORIES = [
  'Food',
  'Travel',
  'Shopping',
  'Rent',
  'Entertainment',
  'Others',
];

export const PAYMENT_METHODS = ['Cash', 'UPI', 'Card', 'Bank Transfer'];

const expenseSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true, min: 0 },
    category: { type: String, required: true, enum: CATEGORIES },
    date: { type: Date, required: true },
    paymentMethod: {
      type: String,
      required: true,
      enum: PAYMENT_METHODS,
      default: 'UPI',
    },
    notes: { type: String, trim: true, default: '' },
  },
  { timestamps: true }
);

expenseSchema.index({ user: 1, date: -1 });

const Expense = mongoose.model('Expense', expenseSchema);
export default Expense;
