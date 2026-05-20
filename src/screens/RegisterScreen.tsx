import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { registerUser } from '../api/apiService';
import InputField from '../components/InputField';
import { registerStyles } from '../styles/RegisterStyles';
import { COLORS } from '../constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';

type RegisterNavProp = NativeStackNavigationProp<
  RootStackParamList,
  'Register'
>;

interface Props {
  navigation: RegisterNavProp;
}

interface FormValues {
  name: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
}

const RegisterScreen: React.FC<Props> = ({ navigation }) => {
  const [form, setForm] = useState<FormValues>({
    name: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState<boolean>(false);

  const updateField = (field: keyof FormValues, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (form.name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }

    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^(\+88)?01[3-9]\d{8}$/.test(form.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Enter a valid Bangladeshi phone number';
    }

    if (!form.password) {
      newErrors.password = 'Password is required';
    } else if (form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    } else if (!/(?=.*[A-Za-z])(?=.*\d)/.test(form.password)) {
      newErrors.password = 'Password must contain letters and numbers';
    }

    if (!form.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (form.confirmPassword !== form.password) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;

    try {
      setLoading(true);
      const response = await registerUser({
        name: form.name.trim(),
        phone: form.phone.trim(),
        password: form.password,
        password_confirmation: form.confirmPassword,
      });

      if (response.success) {
        const otp = response.otp;
        Alert.alert(
          'OTP Sent! 📱',
          `Verification code sent to ${form.phone}${
            otp ? `\n\n[Dev Mode OTP: ${otp}]` : ''
          }`,
          [
            {
              text: 'Verify OTP',
              onPress: () =>
                navigation.navigate('OtpVerify', { phone: form.phone.trim() }),
            },
          ],
        );
      } else {
        Alert.alert(
          'Registration Failed',
          response.message || 'Could not create account. Please try again.',
        );
      }
    } catch (err: any) {
      Alert.alert(
        'Error',
        err?.message || 'Something went wrong. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrength = (): {
    label: string;
    color: string;
    width: string;
  } => {
    const pwd = form.password;
    if (!pwd) return { label: '', color: 'transparent', width: '0%' };
    if (pwd.length < 4)
      return { label: 'Weak', color: COLORS.error, width: '25%' };
    if (pwd.length < 6)
      return { label: 'Fair', color: COLORS.warning, width: '50%' };
    if (/(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])/.test(pwd))
      return { label: 'Strong', color: COLORS.success, width: '100%' };
    if (/(?=.*[A-Za-z])(?=.*\d)/.test(pwd))
      return { label: 'Good', color: COLORS.accent, width: '75%' };
    return { label: 'Fair', color: COLORS.warning, width: '50%' };
  };

  const strength = getPasswordStrength();

  return (
    <SafeAreaView style={registerStyles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <ScrollView
        style={registerStyles.container}
        contentContainerStyle={registerStyles.contentContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={registerStyles.header}>
          <TouchableOpacity
            style={registerStyles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Text style={registerStyles.backArrow}>←</Text>
          </TouchableOpacity>
          <View style={registerStyles.decorCircle1} />
          <View style={registerStyles.decorCircle2} />
          <View style={registerStyles.headerContent}>
            <View style={registerStyles.logoContainer}>
              <Text style={registerStyles.logoText}>BHC</Text>
              <Text style={registerStyles.logoSub}>Jobs</Text>
            </View>
            <Text style={registerStyles.headerTitle}>Join BHCJobs 🚀</Text>
            <Text style={registerStyles.headerSubtitle}>
              Create your free account and start your career journey today
            </Text>
          </View>
        </View>

        {/* Progress Indicator */}
        <View style={registerStyles.progressRow}>
          <View style={registerStyles.progressItem}>
            <View
              style={[
                registerStyles.progressDot,
                registerStyles.progressDotActive,
              ]}
            >
              <Text style={registerStyles.progressDotText}>1</Text>
            </View>
            <Text style={registerStyles.progressLabel}>Details</Text>
          </View>
          <View style={registerStyles.progressLine} />
          <View style={registerStyles.progressItem}>
            <View style={registerStyles.progressDot}>
              <Text
                style={[
                  registerStyles.progressDotText,
                  { color: COLORS.textMuted },
                ]}
              >
                2
              </Text>
            </View>
            <Text
              style={[
                registerStyles.progressLabel,
                { color: COLORS.textMuted },
              ]}
            >
              OTP
            </Text>
          </View>
          <View style={registerStyles.progressLine} />
          <View style={registerStyles.progressItem}>
            <View style={registerStyles.progressDot}>
              <Text
                style={[
                  registerStyles.progressDotText,
                  { color: COLORS.textMuted },
                ]}
              >
                3
              </Text>
            </View>
            <Text
              style={[
                registerStyles.progressLabel,
                { color: COLORS.textMuted },
              ]}
            >
              Done
            </Text>
          </View>
        </View>

        {/* Form Card */}
        <View style={registerStyles.formCard}>
          <Text style={registerStyles.formTitle}>Personal Information</Text>

          <InputField
            label="Full Name"
            leftIcon="👤"
            placeholder="Enter your full name"
            value={form.name}
            onChangeText={(text: string) => updateField('name', text)}
            error={errors.name}
            required
            autoCapitalize="words"
          />

          <InputField
            label="Phone Number"
            leftIcon="📱"
            placeholder="01XXXXXXXXX"
            keyboardType="phone-pad"
            value={form.phone}
            onChangeText={(text: string) => updateField('phone', text)}
            error={errors.phone}
            required
            maxLength={14}
          />

          <InputField
            label="Password"
            leftIcon="🔒"
            placeholder="Create a strong password"
            isPassword
            value={form.password}
            onChangeText={(text: string) => updateField('password', text)}
            error={errors.password}
            required
          />

          {/* Password Strength */}
          {form.password.length > 0 && (
            <View style={registerStyles.strengthContainer}>
              <View style={registerStyles.strengthBar}>
                <View
                  style={[
                    registerStyles.strengthFill,
                    {
                      width: strength.width as any,
                      backgroundColor: strength.color,
                    },
                  ]}
                />
              </View>
              <Text
                style={[
                  registerStyles.strengthLabel,
                  { color: strength.color },
                ]}
              >
                {strength.label}
              </Text>
            </View>
          )}

          <InputField
            label="Confirm Password"
            leftIcon="🔐"
            placeholder="Re-enter your password"
            isPassword
            value={form.confirmPassword}
            onChangeText={(text: string) =>
              updateField('confirmPassword', text)
            }
            error={errors.confirmPassword}
            required
          />

          {/* Agreement */}
          <View style={registerStyles.agreementBox}>
            <Text style={registerStyles.agreementText}>
              By registering, you agree to our{' '}
              <Text style={registerStyles.agreementLink}>Terms of Service</Text>{' '}
              and{' '}
              <Text style={registerStyles.agreementLink}>Privacy Policy</Text>
            </Text>
          </View>

          {/* Register Button */}
          <TouchableOpacity
            style={[
              registerStyles.registerBtn,
              loading && registerStyles.registerBtnDisabled,
            ]}
            onPress={handleRegister}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <View style={registerStyles.btnLoaderRow}>
                <ActivityIndicator size="small" color={COLORS.white} />
                <Text style={registerStyles.registerBtnText}>
                  {' '}
                  Creating Account...
                </Text>
              </View>
            ) : (
              <Text style={registerStyles.registerBtnText}>
                Create Account & Get OTP →
              </Text>
            )}
          </TouchableOpacity>

          {/* Divider */}
          <View style={registerStyles.dividerRow}>
            <View style={registerStyles.divider} />
            <Text style={registerStyles.dividerText}>
              Already have an account?
            </Text>
            <View style={registerStyles.divider} />
          </View>

          {/* Login Link */}
          <TouchableOpacity
            style={registerStyles.loginBtn}
            onPress={() => navigation.navigate('Login')}
            activeOpacity={0.8}
          >
            <Text style={registerStyles.loginBtnText}>Sign In Instead</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default RegisterScreen;
