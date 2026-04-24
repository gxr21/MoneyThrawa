import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import DataManager from '../services/DataManager';

const ExpensesScreen = () => {
  const [expenses, setExpenses] = useState([]);
  const [stats, setStats] = useState({ totalSalary: 0, totalExpenses: 0, netAmount: 0 });
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = useCallback(async () => {
    const data = await DataManager.loadData();
    setExpenses(data.expenses || []);

    let totalSalary = 0;
    let totalExp = 0;

    (data.expenses || []).forEach(e => {
      totalSalary += e.salary;
      totalExp += (e.transport + e.food + e.internet + e.credit + e.personal);
    });

    setStats({
      totalSalary,
      totalExpenses: totalExp,
      netAmount: totalSalary - totalExp
    });
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [fetchData])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={styles.summaryCard}>
        <Text style={styles.summaryText}>Total Salary: {stats.totalSalary.toLocaleString()}</Text>
        <Text style={styles.summaryText}>Total Expenses: {stats.totalExpenses.toLocaleString()}</Text>
        <Text style={[styles.summaryText, styles.bold]}>Net Amount: {stats.netAmount.toLocaleString()}</Text>
      </View>

      {expenses.map((item, index) => (
        <View key={index} style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.dateText}>📅 {item.date}</Text>
            <Text style={styles.salaryText}>💰 {item.salary.toLocaleString()}</Text>
          </View>
          <Text style={styles.detailsText}>
            🚗 Transport: {item.transport.toLocaleString()} | 🍽️ Food: {item.food.toLocaleString()}{"\n"}
            🌐 Internet: {item.internet.toLocaleString()} | 💳 Credit: {item.credit.toLocaleString()} | 👤 Personal: {item.personal.toLocaleString()}
          </Text>
          <View style={styles.cardFooter}>
            <Text style={styles.totalText}>📊 Total: {(item.transport + item.food + item.internet + item.credit + item.personal).toLocaleString()}</Text>
            <Text style={styles.netText}>💎 Net: {(item.salary - (item.transport + item.food + item.internet + item.credit + item.personal)).toLocaleString()}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 10,
  },
  summaryCard: {
    backgroundColor: 'rgba(46, 125, 50, 0.1)',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  summaryText: {
    color: '#2E7D32',
    fontSize: 14,
    marginVertical: 2,
  },
  bold: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  card: {
    backgroundColor: '#F1F8E9',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  dateText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  salaryText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1B5E20',
  },
  detailsText: {
    fontSize: 12,
    color: '#555',
    lineHeight: 18,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 5,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  totalText: {
    fontSize: 14,
    color: '#C62828',
  },
  netText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
});

export default ExpensesScreen;
