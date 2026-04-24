import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import DataManager from '../services/DataManager';

const SavingsScreen = () => {
  const [savings, setSavings] = useState([]);
  const [stats, setStats] = useState({ totalSaved: 0, totalNet: 0, savingsRate: 0 });
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = useCallback(async () => {
    const data = await DataManager.loadData();
    setSavings(data.savings || []);

    let totalSaved = 0;
    let totalNet = 0;

    (data.savings || []).forEach(s => {
      totalSaved += s.saved_amount;
      totalNet += s.net;
    });

    setStats({
      totalSaved,
      totalNet,
      savingsRate: totalNet > 0 ? (totalSaved / totalNet * 100).toFixed(1) : 0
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
        <Text style={styles.summaryText}>Total Savings: {stats.totalSaved.toLocaleString()}</Text>
        <Text style={styles.summaryText}>Total Net: {stats.totalNet.toLocaleString()}</Text>
        <Text style={[styles.summaryText, styles.bold]}>Savings Rate: {stats.savingsRate}%</Text>
      </View>

      {savings.map((item, index) => (
        <View key={index} style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.goalText}>🎯 {item.goal}</Text>
            <Text style={styles.amountText}>💰 {item.saved_amount.toLocaleString()}</Text>
          </View>
          <Text style={styles.detailsText}>
            Net Salary: {item.net.toLocaleString()} | Cumulative: {item.cumulative.toLocaleString()} | Remaining: {item.remaining.toLocaleString()}
          </Text>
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
    backgroundColor: '#E8F5E9',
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
  goalText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
    flex: 1,
  },
  amountText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1B5E20',
  },
  detailsText: {
    fontSize: 12,
    color: '#444',
  },
});

export default SavingsScreen;
