# 📱 FinanceApp Mobile (React Native)

This is the mobile version of the FinanceApp, built with React Native.

## 🚀 How to Run the Project

### 1. Prerequisites
Ensure you have the following installed on your machine:
- **Node.js** (v16 or newer)
- **npm** or **yarn**
- **React Native CLI** or **Expo** (This project is configured for React Native CLI)
- **Android Studio** (for Android emulation) or **Xcode** (for iOS, macOS only)

### 2. Setup
Navigate to the mobile project directory:
```bash
cd finance_mobile
```

Install the dependencies:
```bash
npm install
```

### 3. Running the App

#### For Android:
1. Start an Android Emulator from Android Studio or connect a physical device.
2. Run the following command:
```bash
npm run android
```

#### For iOS (macOS only):
1. Install CocoaPods dependencies:
```bash
cd ios && pod install && cd ..
```
2. Run the following command:
```bash
npm run ios
```

#### Start the Metro Bundler:
If it doesn't start automatically, you can run:
```bash
npm start
```

## 🛠 Project Structure
- `src/screens/`: Contains the main application screens (Expenses, Savings, Add Record, AI Insights).
- `src/services/`: Core business logic including Data Management and AI Advisor.
- `src/navigation/`: Navigation configuration using React Navigation.

## ✨ Features
- **Expense Tracking**: Log and categorize your daily spending.
- **Savings Management**: Track progress towards your financial goals.
- **AI Insights**: Get personalized recommendations and spending analysis.
- **Data Persistence**: Your data is saved locally using AsyncStorage.
