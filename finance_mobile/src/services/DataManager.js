import AsyncStorage from '@react-native-async-storage/async-storage';

const DATA_KEY = '@finance_app_data';

class DataManager {
  constructor() {
    this.data = {
      expenses: [],
      savings: [],
      goals: ["Emergency", "Car", "Wedding", "House", "Travel", "Umrah", "Hajj", "General Savings"]
    };
    this.isLoaded = false;
  }

  async loadData() {
    try {
      const jsonValue = await AsyncStorage.getItem(DATA_KEY);
      if (jsonValue != null) {
        this.data = JSON.parse(jsonValue);
      }
      this.isLoaded = true;
      return this.data;
    } catch (e) {
      console.error('Failed to load data', e);
      return this.data;
    }
  }

  async saveData() {
    // Protection against overwriting data if not loaded yet
    if (!this.isLoaded) {
      console.warn('Attempted to save data before loading. Loading first...');
      await this.loadData();
    }
    try {
      const jsonValue = JSON.stringify(this.data);
      await AsyncStorage.setItem(DATA_KEY, jsonValue);
    } catch (e) {
      console.error('Failed to save data', e);
    }
  }

  async addExpense(expense) {
    if (!this.isLoaded) await this.loadData();
    this.data.expenses.push(expense);
    await this.saveData();
  }

  async addSaving(saving) {
    if (!this.isLoaded) await this.loadData();
    this.data.savings.push(saving);
    await this.saveData();
  }
}

export default new DataManager();
