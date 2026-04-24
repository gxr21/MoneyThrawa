import AsyncStorage from '@react-native-async-storage/async-storage';

const LICENSE_KEY = '@license_data';

class LicenseManager {
  constructor() {
    this.trialDays = 30;
    this.licenseData = null;
  }

  async loadLicense() {
    try {
      const jsonValue = await AsyncStorage.getItem(LICENSE_KEY);
      this.licenseData = jsonValue != null ? JSON.parse(jsonValue) : null;
      return this.licenseData;
    } catch (e) {
      console.error('Failed to load license', e);
      return null;
    }
  }

  async saveLicense(data) {
    try {
      const jsonValue = JSON.stringify(data);
      await AsyncStorage.setItem(LICENSE_KEY, jsonValue);
      this.licenseData = data;
    } catch (e) {
      console.error('Failed to save license', e);
    }
  }

  async validateLicense() {
    if (!this.licenseData) {
      return this.startTrialPeriod();
    }
    return this.checkCurrentLicense();
  }

  async startTrialPeriod() {
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + this.trialDays);

    const trialData = {
      isTrial: true,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
    };

    await this.saveLicense(trialData);
    return {
      valid: true,
      isTrial: true,
      daysRemaining: this.trialDays,
      message: `Trial period: ${this.trialDays} days remaining`,
    };
  }

  async checkCurrentLicense() {
    if (this.licenseData.isTrial) {
      const endDate = new Date(this.licenseData.endDate);
      const now = new Date();
      const remainingDays = Math.ceil((endDate - now) / (1000 * 60 * 60 * 24));

      if (remainingDays <= 0) {
        return { valid: false, message: "Trial period expired" };
      }
      return {
        valid: true,
        isTrial: true,
        daysRemaining: remainingDays,
        message: `${remainingDays} days remaining in trial`,
      };
    } else {
      const expiryDate = new Date(this.licenseData.expiryDate);
      if (new Date() > expiryDate) {
        return { valid: false, message: "License expired" };
      }
      return {
        valid: true,
        isTrial: false,
        message: "License active",
        expiryDate: this.licenseData.expiryDate,
      };
    }
  }

  async verifyLicenseKey(key) {
    if (this.validateKeyFormat(key)) {
      const expiryDate = new Date();
      expiryDate.setFullYear(expiryDate.getFullYear() + 1);
      const licenseData = {
        licenseKey: key,
        issueDate: new Date().toISOString(),
        expiryDate: expiryDate.toISOString(),
        isTrial: false,
      };
      await this.saveLicense(licenseData);
      return { valid: true, message: "License activated successfully" };
    }
    return { valid: false, message: "Invalid license key" };
  }

  validateKeyFormat(key) {
    // Format: FIN-XXXX-XXXX-XXXX-XXXX
    const regex = /^FIN-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/;
    return regex.test(key);
  }
}

export default new LicenseManager();
