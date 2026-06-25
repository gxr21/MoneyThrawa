import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import AIAdvisor from '../services/AIAdvisor';
import DataManager from '../services/DataManager';

const AIInsightsScreen = () => {
  const [result, setResult] = useState('Click on "Data Analysis" to see recommendations.');

  const showAIAnalysis = () => {
    const expenses = DataManager.data.expenses;
    const savings = DataManager.data.savings;

    let insights = [];

    if (expenses.length > 0) {
      insights.push(AIAdvisor.analyzeSpendingPatterns(expenses));
      insights.push(AIAdvisor.getSmartRecommendations(expenses));
      insights.push(AIAdvisor.detectSpendingAnomalies(expenses));
    } else {
      insights.push("No expense data to analyze.");
    }

    if (savings.length > 0) {
      insights.push(AIAdvisor.predictSavingsGoals(savings, 100000));
    }

    insights.push(`💡 One last piece of advice: ${AIAdvisor.generateFinancialTips()}`);

    setResult(insights.join('\n\n'));
  };

  const showRandomTips = () => {
    const tip = AIAdvisor.generateFinancialTips();
    setResult(`💡 Financial advice:\n\n${tip}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Smart Financial Assistant</Text>

      <ScrollView style={styles.resultContainer}>
        <Text style={styles.resultText}>{result}</Text>
      </ScrollView>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.button, styles.analyzeBtn]}
          onPress={showAIAnalysis}
          accessibilityRole="button"
          accessibilityLabel="Perform AI Data Analysis"
        >
          <Text style={styles.buttonText}>Data Analysis</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.tipsBtn]}
          onPress={showRandomTips}
          accessibilityRole="button"
          accessibilityLabel="Show Random Financial Tips"
        >
          <Text style={styles.buttonText}>Random Tips</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0277BD',
    textAlign: 'center',
    marginBottom: 20,
  },
  resultContainer: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  resultText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    flex: 0.48,
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  analyzeBtn: {
    backgroundColor: '#2E7D32',
  },
  tipsBtn: {
    backgroundColor: '#0277BD',
  },
  buttonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default AIInsightsScreen;
