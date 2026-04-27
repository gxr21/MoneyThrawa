import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import DataManager from '../services/DataManager';

const AddRecordScreen = () => {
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
  const [isSaving, setIsSaving] = useState(false);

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
  };

  return (
    <ScrollView style={styles.container}>
      {[
        { label: '📅 Date', name: 'date', placeholder: 'MM/DD/YYYY (optional)', hint: 'Enter the record date or leave blank for today' },
        { label: '💰 Total Salary', name: 'salary', keyboardType: 'numeric', placeholder: 'e.g. 5000', hint: 'Enter your total monthly salary' },
        { label: '🚗 Transportation', name: 'transport', keyboardType: 'numeric', placeholder: 'e.g. 200', hint: 'Monthly transportation costs' },
        { label: '🍽️ Food + Drinks', name: 'food', keyboardType: 'numeric', placeholder: 'e.g. 600', hint: 'Monthly food and beverage costs' },
        { label: '🌐 Internet', name: 'internet', keyboardType: 'numeric', placeholder: 'e.g. 50', hint: 'Monthly internet and data costs' },
        { label: '💳 Credit Card', name: 'credit', keyboardType: 'numeric', placeholder: 'e.g. 300', hint: 'Monthly credit card payments' },
        { label: '👤 Personal Needs', name: 'personal', keyboardType: 'numeric', placeholder: 'e.g. 150', hint: 'Other personal expenditures' },
        { label: '🎯 Savings Goal', name: 'goal', placeholder: 'e.g. Emergency', hint: 'What are you saving for?' },
      ].map((field) => (
        <View key={field.name} style={styles.inputContainer}>
          <Text style={styles.label}>{field.label}</Text>
          <TextInput
            style={styles.input}
            value={formData[field.name]}
            onChangeText={(text) => handleInputChange(field.name, text)}
            keyboardType={field.keyboardType || 'default'}
            placeholder={field.placeholder || field.label}
            accessibilityLabel={field.label}
            accessibilityHint={field.hint}
          />
        </View>
      ))}

      <TouchableOpacity
        style={[styles.button, isSaving && styles.disabledButton]}
        onPress={addExpenseRecord}
        disabled={isSaving}
        accessibilityRole="button"
        accessibilityLabel={isSaving ? 'Saving record' : 'Add New Record'}
        accessibilityHint="Saves the current expense data to your records"
      >
        <Text style={styles.buttonText}>
          {isSaving ? 'Saving...' : 'Add New Record'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={calculateSavings}
        accessibilityRole="button"
        accessibilityLabel="Calculate Savings"
        accessibilityHint="Calculates estimated savings based on the values above"
      >
        <Text style={styles.buttonText}>Calculate Savings</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.clearButton]}
        onPress={clearAllFields}
        accessibilityRole="button"
        accessibilityLabel="Clear All"
        accessibilityHint="Resets all input fields to their default values"
      >
        <Text style={styles.buttonText}>Clear All</Text>
      </TouchableOpacity>

      {result ? (
        <View style={styles.resultContainer} accessibilityLiveRegion="polite">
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
  clearButton: {
    backgroundColor: '#C62828',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  disabledButton: {
    backgroundColor: '#A5D6A7',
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
