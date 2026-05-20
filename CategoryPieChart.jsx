const pctChange = (current, previous) => {
  if (previous === 0) return current > 0 ? 100 : 0;
  return Math.round(((current - previous) / previous) * 100);
};

const sumByCategory = (expenses) => {
  const map = {};
  expenses.forEach((e) => {
    map[e.category] = (map[e.category] || 0) + e.amount;
  });
  return map;
};

const total = (expenses) => expenses.reduce((s, e) => s + e.amount, 0);

export const generateInsights = ({
  expenses,
  monthlySpent,
  budgetAmount,
  weekExpenses,
  lastWeekExpenses,
  monthExpenses,
}) => {
  const insights = [];
  const savingsTips = [];

  if (budgetAmount > 0) {
    const usedPct = Math.round((monthlySpent / budgetAmount) * 100);
    if (usedPct >= 100) {
      insights.push({
        type: 'budget',
        message: 'You have exceeded your monthly budget.',
        severity: 'danger',
      });
    } else if (usedPct >= 80) {
      insights.push({
        type: 'budget',
        message: 'You are close to your monthly budget.',
        severity: 'warning',
      });
    }
  }

  const weekByCat = sumByCategory(weekExpenses);
  const lastWeekByCat = sumByCategory(lastWeekExpenses);

  const topWeekCat = Object.entries(weekByCat).sort((a, b) => b[1] - a[1])[0];
  if (topWeekCat && topWeekCat[1] > 0) {
    insights.push({
      type: 'category',
      message: `You spent more on ${topWeekCat[0]} this week (₹${topWeekCat[1].toLocaleString('en-IN')}).`,
      severity: 'info',
    });
  }

  Object.keys(weekByCat).forEach((cat) => {
    const change = pctChange(weekByCat[cat] || 0, lastWeekByCat[cat] || 0);
    if (change >= 15 && (weekByCat[cat] || 0) > 0) {
      insights.push({
        type: 'trend',
        message: `Your ${cat} expenses increased by ${change}% compared to last week.`,
        severity: 'warning',
      });
    }
  });

  const monthByCat = sumByCategory(monthExpenses);
  const monthTotal = total(monthExpenses);
  if (monthTotal > 0) {
    const foodPct = Math.round(((monthByCat.Food || 0) / monthTotal) * 100);
    if (foodPct > 40) {
      savingsTips.push(
        'Food is over 40% of your spending. Try meal planning or hostel mess to save money.'
      );
    }
    const entPct = Math.round(
      ((monthByCat.Entertainment || 0) / monthTotal) * 100
    );
    if (entPct > 25) {
      savingsTips.push(
        'Entertainment costs are high. Set a weekly fun budget and stick to it.'
      );
    }
  }

  if (insights.length === 0 && expenses.length > 0) {
    insights.push({
      type: 'general',
      message: 'Great job tracking! Keep logging expenses daily for better insights.',
      severity: 'success',
    });
  }

  if (expenses.length === 0) {
    insights.push({
      type: 'general',
      message: 'Add your first expense to start receiving smart insights.',
      severity: 'info',
    });
  }

  return { insights, savingsTips };
};

export const getDateRanges = () => {
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfWeek = new Date(startOfDay);
  startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
  const startOfLastWeek = new Date(startOfWeek);
  startOfLastWeek.setDate(startOfLastWeek.getDate() - 7);
  const endOfLastWeek = new Date(startOfWeek);
  endOfLastWeek.setMilliseconds(-1);
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

  return {
    startOfDay,
    startOfWeek,
    startOfLastWeek,
    endOfLastWeek,
    startOfMonth,
    endOfMonth,
    monthKey: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`,
  };
};
