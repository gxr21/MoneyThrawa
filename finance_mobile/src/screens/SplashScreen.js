import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ProgressBarAndroid, ProgressViewIOS, Platform, Alert } from 'react-native';
import LicenseManager from '../services/LicenseManager';
import AntiPiracy from '../services/AntiPiracy';
import DataManager from '../services/DataManager';

const SplashScreen = ({ navigation }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const initializeApp = async () => {
      // Security Check
      if (AntiPiracy.detectTampering()) {
        Alert.alert("Security Warning", AntiPiracy.showWarning());
      }

      // Load Data
      await DataManager.loadData();

      // License Check
      const licenseStatus = await LicenseManager.loadLicense();
      const validation = await LicenseManager.validateLicense();

      if (!validation.valid) {
        Alert.alert("License Error", validation.message);
        // In a real app, we might redirect to a License activation screen here
      }
    };

    initializeApp();

    const interval = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 1) {
          clearInterval(interval);
          setTimeout(() => {
            navigation.replace('Main');
          }, 500);
          return 1;
        }
        return oldProgress + 0.1;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Expense & Savings Manager</Text>
      <Text style={styles.subtitle}>Your smart money management app{"\n"}Achieving financial goals made easy</Text>

      <View style={styles.progressContainer}>
        {Platform.OS === 'android' ? (
          <ProgressBarAndroid
            styleAttr="Horizontal"
            indeterminate={false}
            progress={progress}
            color="#E8F5E9"
          />
        ) : (
          <ProgressViewIOS
            progress={progress}
            progressTintColor="#E8F5E9"
          />
        )}
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1B5E20',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  title: {
    fontSize: 28,
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 16,
    color: '#C8E6C9',
    textAlign: 'center',
    marginBottom: 60,
  },
  progressContainer: {
    width: '100%',
  },
  loadingText: {
    color: '#F1F8E9',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
  }
});

export default SplashScreen;
