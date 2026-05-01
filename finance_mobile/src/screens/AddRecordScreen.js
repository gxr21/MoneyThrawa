import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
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
    Alert.alert(
      'Clear All Fields',
      'Are you sure you want to clear all input fields? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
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
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      {[
        { label: 'Date (e.g., 09/15/2025)', name: 'date' },
        { label: 'Total Salary', name: 'salary', keyboardType: 'numeric' },
        { label: 'Transportation', name: 'transport', keyboardType: 'numeric' },
        { label: 'Food + Drinks', name: 'food', keyboardType: 'numeric' },
        { label: 'Internet', name: 'internet', keyboardType: 'numeric' },
        { label: 'Credit Card', name: 'credit', keyboardType: 'numeric' },
        { label: 'Personal Needs', name: 'personal', keyboardType: 'numeric' },
        { label: 'Savings Goal', name: 'goal' },
      ].map((field) => (
        <View key={field.name} style={styles.inputContainer}>
          <Text style={styles.label}>{field.label}</Text>
          <TextInput
            style={styles.input}
            value={formData[field.name]}
            onChangeText={(text) => handleInputChange(field.name, text)}
            keyboardType={field.keyboardType || 'default'}
            placeholder={field.label}
          />
        </View>
      ))}

      <TouchableOpacity
        style={[styles.button, isSaving && styles.disabledButton]}
        onPress={addExpenseRecord}
        disabled={isSaving}
        accessibilityLabel="Add new expense record"
        accessibilityRole="button"
        accessibilityHint="Saves the current form data as a new expense record"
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
        accessibilityLabel="Calculate potential savings"
        accessibilityRole="button"
        accessibilityHint="Calculates 15% savings based on the current salary and expenses entered"
      >
        <Text style={styles.buttonText}>Calculate Savings</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.clearButton]}
        onPress={clearAllFields}
        accessibilityLabel="Clear all form fields"
        accessibilityRole="button"
        accessibilityHint="Resets all input fields in the form to their default values"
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
    backgroundColor: '#A5D6A7',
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
