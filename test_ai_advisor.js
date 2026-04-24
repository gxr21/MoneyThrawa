import AIAdvisor from './finance_mobile/src/services/AIAdvisor.js';

const mockExpenses = [
  { salary: 1000, transport: 100, food: 200, internet: 50, credit: 100, personal: 50 },
  { salary: 1100, transport: 110, food: 220, internet: 55, credit: 110, personal: 55 },
  { salary: 1200, transport: 120, food: 240, internet: 60, credit: 120, personal: 60 }
];

console.log("Testing AIAdvisor...");

const analysis = AIAdvisor.analyzeSpendingPatterns(mockExpenses);
console.log("Analysis:", analysis);

const rec = AIAdvisor.getSmartRecommendations(mockExpenses);
console.log("Recommendation:", rec);

const anomaly = AIAdvisor.detectSpendingAnomalies([...mockExpenses, { salary: 1200, transport: 500, food: 500, internet: 60, credit: 120, personal: 60 }]);
console.log("Anomaly Check:", anomaly);

const tip = AIAdvisor.generateFinancialTips();
console.log("Tip:", tip);

const savingsData = [
  { saved_amount: 100, date: '01/01/2023' },
  { saved_amount: 150, date: '02/01/2023' },
  { saved_amount: 200, date: '03/01/2023' }
];
const prediction = AIAdvisor.predictSavingsGoals(savingsData, 1000);
console.log("Prediction:", prediction);
