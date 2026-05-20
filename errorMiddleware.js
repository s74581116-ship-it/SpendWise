import { validationResult } from 'express-validator';
import Budget from '../models/Budget.js';
import Expense from '../models/Expense.js';
import { getDateRanges } from '../utils/insightsEngine.js';

export const getBudget = async (req, res) => {
  const { monthKey, startOfMonth, endOfMonth } = getDateRanges();

  const budget = await Budget.findOne({ user: req.user._id, month: monthKey });

  const spent = await Expense.aggregate([
    {
      $match: {
        user: req.user._id,
        date: { $gte: startOfMonth, $lte: endOfMonth },
      },
    },
    { $group: { _id: null, total: { $sum: '$amount' } } },
  ]);

  const monthlySpent = spent[0]?.total || 0;
  const budgetAmount = budget?.amount || 0;
  const remaining = budgetAmount - monthlySpent;

  res.json({
    month: monthKey,
    amount: budgetAmount,
    spent: monthlySpent,
    remaining,
    percentUsed: budgetAmount > 0 ? Math.round((monthlySpent / budgetAmount) * 100) : 0,
  });
};

export const setBudget = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { monthKey } = getDateRanges();
  const { amount, month } = req.body;
  const targetMonth = month || monthKey;

  const budget = await Budget.findOneAndUpdate(
    { user: req.user._id, month: targetMonth },
    { amount, user: req.user._id, month: targetMonth },
    { new: true, upsert: true, runValidators: true }
  );

  res.json(budget);
};
