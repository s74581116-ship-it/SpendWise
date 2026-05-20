import { validationResult } from 'express-validator';
import Expense from '../models/Expense.js';
import { getDateRanges } from '../utils/insightsEngine.js';

export const getExpenses = async (req, res) => {
  const { category, startDate, endDate, search } = req.query;
  const filter = { user: req.user._id };

  if (category) filter.category = category;
  if (startDate || endDate) {
    filter.date = {};
    if (startDate) filter.date.$gte = new Date(startDate);
    if (endDate) filter.date.$lte = new Date(endDate);
  }
  if (search) {
    filter.notes = { $regex: search, $options: 'i' };
  }

  const expenses = await Expense.find(filter).sort({ date: -1 });
  res.json(expenses);
};

export const createExpense = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const expense = await Expense.create({ ...req.body, user: req.user._id });
  res.status(201).json(expense);
};

export const updateExpense = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const expense = await Expense.findOne({ _id: req.params.id, user: req.user._id });
  if (!expense) {
    return res.status(404).json({ message: 'Expense not found' });
  }

  Object.assign(expense, req.body);
  await expense.save();
  res.json(expense);
};

export const deleteExpense = async (req, res) => {
  const expense = await Expense.findOne({ _id: req.params.id, user: req.user._id });
  if (!expense) {
    return res.status(404).json({ message: 'Expense not found' });
  }
  await expense.deleteOne();
  res.json({ message: 'Expense removed' });
};

export const getStats = async (req, res) => {
  const { startOfDay, startOfWeek, startOfMonth, endOfMonth } = getDateRanges();
  const userId = req.user._id;

  const [daily, weekly, monthly, recent, categoryAgg, monthlyBar] =
    await Promise.all([
      Expense.aggregate([
        { $match: { user: userId, date: { $gte: startOfDay } } },
        { $group: { _id: null, total: { $sum: '$amount' } } },
      ]),
      Expense.aggregate([
        { $match: { user: userId, date: { $gte: startOfWeek } } },
        { $group: { _id: null, total: { $sum: '$amount' } } },
      ]),
      Expense.aggregate([
        {
          $match: {
            user: userId,
            date: { $gte: startOfMonth, $lte: endOfMonth },
          },
        },
        { $group: { _id: null, total: { $sum: '$amount' } } },
      ]),
      Expense.find({ user: userId }).sort({ date: -1 }).limit(8),
      Expense.aggregate([
        {
          $match: {
            user: userId,
            date: { $gte: startOfMonth, $lte: endOfMonth },
          },
        },
        { $group: { _id: '$category', total: { $sum: '$amount' } } },
      ]),
      getMonthlyBarData(userId),
    ]);

  const weeklyTrend = await getWeeklyTrend(userId);

  res.json({
    dailyTotal: daily[0]?.total || 0,
    weeklyTotal: weekly[0]?.total || 0,
    monthlyTotal: monthly[0]?.total || 0,
    recent,
    categoryBreakdown: categoryAgg.map((c) => ({
      category: c._id,
      total: c.total,
    })),
    monthlyBar,
    weeklyTrend,
  });
};

async function getMonthlyBarData(userId) {
  const now = new Date();
  const months = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const end = new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59);
    const label = d.toLocaleString('en-IN', { month: 'short' });
    const result = await Expense.aggregate([
      { $match: { user: userId, date: { $gte: d, $lte: end } } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);
    months.push({ month: label, total: result[0]?.total || 0 });
  }
  return months;
}

async function getWeeklyTrend(userId) {
  const days = [];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const dayStart = new Date(now);
    dayStart.setDate(dayStart.getDate() - i);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(dayStart);
    dayEnd.setHours(23, 59, 59, 999);
    const label = dayStart.toLocaleString('en-IN', { weekday: 'short' });
    const result = await Expense.aggregate([
      { $match: { user: userId, date: { $gte: dayStart, $lte: dayEnd } } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);
    days.push({ day: label, total: result[0]?.total || 0 });
  }
  return days;
}
