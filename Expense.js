import Expense from '../models/Expense.js';
import Budget from '../models/Budget.js';
import { generateInsights, getDateRanges } from '../utils/insightsEngine.js';

export const getInsights = async (req, res) => {
  const {
    startOfWeek,
    startOfLastWeek,
    endOfLastWeek,
    startOfMonth,
    endOfMonth,
    monthKey,
  } = getDateRanges();

  const userId = req.user._id;

  const [weekExpenses, lastWeekExpenses, monthExpenses, budget, allCount] =
    await Promise.all([
      Expense.find({ user: userId, date: { $gte: startOfWeek } }),
      Expense.find({
        user: userId,
        date: { $gte: startOfLastWeek, $lte: endOfLastWeek },
      }),
      Expense.find({
        user: userId,
        date: { $gte: startOfMonth, $lte: endOfMonth },
      }),
      Budget.findOne({ user: userId, month: monthKey }),
      Expense.countDocuments({ user: userId }),
    ]);

  const monthlySpent = monthExpenses.reduce((s, e) => s + e.amount, 0);

  const result = generateInsights({
    expenses: monthExpenses,
    monthlySpent,
    budgetAmount: budget?.amount || 0,
    weekExpenses,
    lastWeekExpenses,
    monthExpenses,
  });

  res.json({ ...result, totalExpenses: allCount });
};
