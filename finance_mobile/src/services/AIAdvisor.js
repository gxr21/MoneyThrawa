class AIAdvisor {
  constructor() {
    this.tips = [
      "Save 15% of your income every month",
      "Set clear and measurable financial goals.",
      "Track your expenses daily for a month",
      "Buy needs, not wants.",
      "Create an emergency fund for 3-6 months.",
      "Reduce high-interest debt first.",
      "Invest in your financial education",
      "Review your budget every month.",
      "Pay yourself first (saving before spending)",
      "Use finance apps to monitor your spending.",
      "Avoid impulse purchases",
      "Increase your income with additional sources",
      "Learn to cook at home to save money",
      "Car maintenance prevents major expenses later.",
      "Use your credit card wisely."
    ];
  }

  // Simple Linear Regression
  _linearRegression(x, y) {
    const n = x.length;
    let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
    for (let i = 0; i < n; i++) {
      sumX += x[i];
      sumY += y[i];
      sumXY += x[i] * y[i];
      sumXX += x[i] * x[i];
    }
    const denominator = (n * sumXX - sumX * sumX);
    if (denominator === 0) {
      // Fallback if all x values are the same
      return { slope: 0, intercept: sumY / n };
    }
    const slope = (n * sumXY - sumX * sumY) / denominator;
    const intercept = (sumY - slope * sumX) / n;
    return { slope, intercept };
  }

  analyzeSpendingPatterns(expenses) {
    if (expenses.length < 2) {
      return "💡 Add more data to analyze spending patterns.";
    }

    try {
      const salaries = expenses.map(e => e.salary);
      const totals = expenses.map(e => (e.transport || 0) + (e.food || 0) + (e.internet || 0) + (e.credit || 0) + (e.personal || 0));

      const { slope, intercept } = this._linearRegression(salaries, totals);

      const lastSalary = salaries[salaries.length - 1];
      const nextSalary = lastSalary * 1.1;
      const predictedSpending = slope * nextSalary + intercept;

      return `Expected spending: with salary ${nextSalary.toLocaleString()}, Expected spending: ${predictedSpending.toLocaleString()}`;
    } catch (e) {
      return `Parsing error: ${e.message}`;
    }
  }

  getSmartRecommendations(expenses) {
    if (expenses.length === 0) {
      return "Start logging expenses to get personalized recommendations.";
    }

    const categories = ['transport', 'food', 'internet', 'credit', 'personal'];
    const categoryNames = {
      transport: 'Transportation',
      food: 'Food',
      internet: 'Internet',
      credit: 'Credit',
      personal: 'Personal'
    };

    const lastExpense = expenses[expenses.length - 1];
    let highestCat = categories[0];
    let highestValue = lastExpense[highestCat] || 0;

    categories.forEach(cat => {
      const val = lastExpense[cat] || 0;
      if (val > highestValue) {
        highestValue = val;
        highestCat = cat;
      }
    });

    const recommendationsDb = {
      transport: [
        "Try shared transportation to save 30% on transportation costs.",
        "Use public transportation two days a week.",
        "Short distances: Walk instead of driving."
      ],
      food: [
        "Plan meals for the week to avoid eating out.",
        "Buy grains and staples in bulk.",
        "Reduce eating out at restaurants"
      ],
      internet: [
        "Check your current internet package, there may be better offers.",
        "Use WiFi Free in public places when available",
        "Turn off the internet at night to save energy."
      ],
      credit: [
        "Pay the balance in full each month to avoid interest.",
        "Reduce credit card use for small purchases.",
        "Review your statement to find unnecessary subscriptions."
      ],
      personal: [
        "Make a shopping list and stick to it.",
        "Reduce impulse purchases online",
        "Set a monthly budget for personal expenses."
      ]
    };

    const recs = recommendationsDb[highestCat];
    const recommendation = recs[Math.floor(Math.random() * recs.length)];

    return `Highest spending: ${categoryNames[highestCat]} (${highestValue.toLocaleString()})\n${recommendation}`;
  }

  predictSavingsGoals(savingsData, targetAmount) {
    if (savingsData.length < 3) {
      return "⏳ Add at least 3 months of data for forecasting.";
    }

    try {
      const lastThree = savingsData.slice(-3);
      const avgMonthlySavings = lastThree.reduce((sum, s) => sum + s.saved_amount, 0) / 3;

      if (avgMonthlySavings <= 0) {
        return "📉 You need to increase your savings rate to achieve the goal.";
      }

      const monthsNeeded = targetAmount / avgMonthlySavings;
      const targetDate = new Date();
      targetDate.setMonth(targetDate.getMonth() + Math.ceil(monthsNeeded));

      return `📈 Average savings: ${avgMonthlySavings.toLocaleString()} Monthly, you will achieve ${targetAmount.toLocaleString()} in ${monthsNeeded.toFixed(1)} Months (≈ ${targetDate.toLocaleString('default', { month: 'short', year: 'numeric' })})`;
    } catch (e) {
      return `Prediction error: ${e.message}`;
    }
  }

  detectSpendingAnomalies(expenses) {
    if (expenses.length < 4) {
      return "Add at least 4 months to detect abnormal patterns.";
    }

    try {
      const spendingTotals = expenses.map(e => (e.transport || 0) + (e.food || 0) + (e.internet || 0) + (e.credit || 0) + (e.personal || 0));
      const history = spendingTotals.slice(0, -1);
      const current = spendingTotals[spendingTotals.length - 1];

      const mean = history.reduce((a, b) => a + b) / history.length;
      const stdDev = Math.sqrt(history.map(x => Math.pow(x - mean, 2)).reduce((a, b) => a + b) / history.length);

      if (current > mean + 2 * stdDev) {
        return `⚠️ Abnormal spending: ${current.toLocaleString()} (Average: ${mean.toLocaleString()})`;
      } else if (current < mean - 2 * stdDev) {
        return `✅ Spending less than usual: ${current.toLocaleString()} (Saved ${ (mean - current).toLocaleString() })`;
      } else {
        return `Spending is normal: ${current.toLocaleString()} (Within the expected range)`;
      }
    } catch (e) {
      return `Pattern detection error: ${e.message}`;
    }
  }

  generateFinancialTips() {
    return this.tips[Math.floor(Math.random() * this.tips.length)];
  }
}

export default new AIAdvisor();
