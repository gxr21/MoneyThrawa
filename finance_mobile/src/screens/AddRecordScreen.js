import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import DataManager from '../services/DataManager';

const AddRecordScreen = () => {
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    date: '',
    salary: '',
    transport: '',
    food: '',
    internet: '',
    credit: '',
    personal: '',
    goal: 'Emergency'
  });

  const [result, setResult] = useState('');

  const handleInputChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const parseNumeric = (val) => {
    if (!val || val.trim() === '') return 0;
    const parsed = parseFloat(val.replace(/,/g, ''));
    return isNaN(parsed) ? 0 : parsed;
  };

  const addExpenseRecord = async () => {
    if (isSaving) return;
    setIsSaving(true);
    try {
      if (!formData.salary || formData.salary.trim() === '') {
        Alert.alert('Error', 'Please enter a salary!');
        return;
      }

      const dateStr = formData.date || new Date().toLocaleDateString();
      const salary = parseNumeric(formData.salary);
      const transport = parseNumeric(formData.transport);
      const food = parseNumeric(formData.food);
      const internet = parseNumeric(formData.internet);
      const credit = parseNumeric(formData.credit);
      const personal = parseNumeric(formData.personal);

      const newExpense = {
        date: dateStr,
        salary,
        transport,
        food,
        internet,
        credit,
        personal
      };

      await DataManager.addExpense(newExpense);

      const totalExp = transport + food + internet + credit + personal;
      const net = salary - totalExp;
      const saved = Math.floor(net * 0.15);

      const cumulative = DataManager.data.savings.length > 0
        ? DataManager.data.savings[DataManager.data.savings.length - 1].cumulative
        : 0;

      const newSaving = {
        net,
        saved_amount: saved,
        goal: formData.goal,
        cumulative: cumulative + saved,
        remaining: net - saved
      };

      await DataManager.addSaving(newSaving);

      setResult(`Record added successfully!\nNet: ${net.toLocaleString()}\nSavings: ${saved.toLocaleString()}`);

      setFormData({
        date: '',
        salary: '',
        transport: '',
        food: '',
        internet: '',
        credit: '',
        personal: '',
        goal: 'Emergency'
      });
    } catch (e) {
      Alert.alert('Error', 'Please enter valid values!');
    } finally {
      setIsSaving(false);
    }
  };

  const calculateSavings = () => {
    try {
      const salary = parseNumeric(formData.salary);
      const totalExp = ['transport', 'food', 'internet', 'credit', 'personal']
        .reduce((sum, key) => sum + parseNumeric(formData[key]), 0);
      const net = salary - totalExp;
      const savings = net * 0.15;

      setResult(`Salary: ${salary.toLocaleString()}\nExpenses: ${totalExp.toLocaleString()}\nNet: ${net.toLocaleString()}\nSavings (15%): ${Math.floor(savings).toLocaleString()}`);
    } catch (e) {
      setResult('Error in data!');
    }
  };

  const clearAllFields = () => {
    Alert.alert(
      'Confirm Clear',
      'Are you sure you want to clear all fields? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            setFormData({
              date: '',
              salary: '',
              transport: '',
              food: '',
              internet: '',
              credit: '',
              personal: '',
              goal: 'Emergency'
            });
            setResult('All fields cleared!');
          }
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      {[
        { label: 'Date (e.g., 09/15/2025)', name: 'date', hint: 'Enter date or leave blank for today' },
        { label: 'Total Salary', name: 'salary', keyboardType: 'numeric', hint: 'Enter your total monthly salary' },
        { label: 'Transportation', name: 'transport', keyboardType: 'numeric', hint: 'Total transportation costs' },
        { label: 'Food + Drinks', name: 'food', keyboardType: 'numeric', hint: 'Total food and drinks costs' },
        { label: 'Internet', name: 'internet', keyboardType: 'numeric', hint: 'Total internet costs' },
        { label: 'Credit Card', name: 'credit', keyboardType: 'numeric', hint: 'Total credit card payments' },
        { label: 'Personal Needs', name: 'personal', keyboardType: 'numeric', hint: 'Total personal needs costs' },
        { label: 'Savings Goal', name: 'goal', hint: 'Goal for these savings' },
      ].map((field) => (
        <View key={field.name} style={styles.inputContainer}>
          <Text style={styles.label}>{field.label}</Text>
          <TextInput
            style={styles.input}
            value={formData[field.name]}
            onChangeText={(text) => handleInputChange(field.name, text)}
            keyboardType={field.keyboardType || 'default'}
            placeholder={field.label}
            accessibilityLabel={field.label}
            accessibilityHint={field.hint}
          />
        </View>
      ))}

      <TouchableOpacity
        style={[styles.button, isSaving && styles.disabledButton]}
        onPress={addExpenseRecord}
        disabled={isSaving}
        accessibilityLabel="Add New Record"
        accessibilityRole="button"
        accessibilityHint="Saves the current record to your history"
      >
        {isSaving ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.buttonText}>Add New Record</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={calculateSavings}
        accessibilityLabel="Calculate Savings"
        accessibilityRole="button"
        accessibilityHint="Calculates the net and 15 percent savings based on entered values"
      >
        <Text style={styles.buttonText}>Calculate Savings</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.clearButton]}
        onPress={clearAllFields}
        accessibilityLabel="Clear All Fields"
        accessibilityRole="button"
        accessibilityHint="Clears all the data entered in the form"
      >
        <Text style={styles.buttonText}>Clear All</Text>
      </TouchableOpacity>

      {result ? (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>{result}</Text>
        </View>
      ) : null}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#fff',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  label: {
    flex: 0.4,
    fontSize: 14,
    color: '#333',
  },
  input: {
    flex: 0.6,
    height: 50,
    backgroundColor: '#F5F8F5',
    borderRadius: 8,
    paddingHorizontal: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  button: {
    backgroundColor: '#2E7D32',
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  disabledButton: {
    backgroundColor: '#81C784',
  },
  clearButton: {
    backgroundColor: '#C62828',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultContainer: {
    marginTop: 10,
    padding: 15,
    backgroundColor: '#F1F8E9',
    borderRadius: 10,
    marginBottom: 30,
  },
  resultText: {
    fontSize: 14,
    color: '#2E7D32',
    textAlign: 'center',
  },
});

export default AddRecordScreen;
