import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types';
import {loginUser} from '../api/apiService';
import InputField from '../components/InputField';
import {loginStyles} from '../styles/LoginStyles';
import {COLORS} from '../constants/theme';
import {SafeAreaView} from 'react-native-safe-area-context';

type LoginNavProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

interface Props {
  navigation: LoginNavProp;
}

interface FormErrors {
  phone?: string;
  password?: string;
}

const LoginScreen: React.FC<Props> = ({navigation}) => {
  const [phone, setPhone] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState<boolean>(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^(\+88)?01[3-9]\d{8}$/.test(phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Enter a valid Bangladeshi phone number';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;

    try {
      setLoading(true);
      const response = await loginUser({
        phone: phone.trim(),
        password,
      });

      if (response.success) {
        Alert.alert(
          'Success! 🎉',
          response.message || 'Logged in successfully',
          [{text: 'OK', onPress: () => navigation.navigate('Landing')}],
        );
      } else {
        Alert.alert(
          'Login Failed',
          response.message || 'Invalid credentials. Please try again.',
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

  return (
    <SafeAreaView style={loginStyles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <ScrollView
        style={loginStyles.container}
        contentContainerStyle={loginStyles.contentContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={loginStyles.header}>
          <TouchableOpacity
            style={loginStyles.backBtn}
            onPress={() => navigation.goBack()}>
            <Text style={loginStyles.backArrow}>←</Text>
          </TouchableOpacity>
          <View style={loginStyles.decorCircle1} />
          <View style={loginStyles.decorCircle2} />
          <View style={loginStyles.headerContent}>
            <View style={loginStyles.logoContainer}>
              <Text style={loginStyles.logoText}>BHC</Text>
              <Text style={loginStyles.logoSub}>Jobs</Text>
            </View>
            <Text style={loginStyles.headerTitle}>Welcome Back! 👋</Text>
            <Text style={loginStyles.headerSubtitle}>
              Sign in to access thousands of job opportunities
            </Text>
          </View>
        </View>

        {/* Form Card */}
        <View style={loginStyles.formCard}>
          <Text style={loginStyles.formTitle}>Login to your account</Text>

          <InputField
            label="Phone Number"
            leftIcon="📞"
            placeholder="01XXXXXXXXX"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={(text: string) => {
              setPhone(text);
              if (errors.phone) {
                setErrors(prev => ({...prev, phone: undefined}));
              }
            }}
            error={errors.phone}
            required
            maxLength={14}
          />

          <InputField
            label="Password"
            leftIcon="🔒"
            placeholder="Enter your password"
            isPassword
            value={password}
            onChangeText={(text: string) => {
              setPassword(text);
              if (errors.password) {
                setErrors(prev => ({...prev, password: undefined}));
              }
            }}
            error={errors.password}
            required
          />

          {/* Login Button */}
          <TouchableOpacity
            style={[
              loginStyles.loginBtn,
              loading && loginStyles.loginBtnDisabled,
            ]}
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.85}>
            {loading ? (
              <View style={loginStyles.btnLoaderRow}>
                <ActivityIndicator size="small" color={COLORS.white} />
                <Text style={loginStyles.loginBtnText}> Signing In...</Text>
              </View>
            ) : (
              <Text style={loginStyles.loginBtnText}>Sign In →</Text>
            )}
          </TouchableOpacity>

          {/* Divider */}
          <View style={loginStyles.dividerRow}>
            <View style={loginStyles.divider} />
            <Text style={loginStyles.dividerText}>Don't have an account?</Text>
            <View style={loginStyles.divider} />
          </View>

          {/* Register Link */}
          <TouchableOpacity
            style={loginStyles.registerBtn}
            onPress={() => navigation.navigate('Register')}
            activeOpacity={0.8}>
            <Text style={loginStyles.registerBtnText}>Create New Account</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <Text style={loginStyles.footerNote}>
          By signing in, you agree to our{' '}
          <Text style={loginStyles.linkText}>Terms of Service</Text> and{' '}
          <Text style={loginStyles.linkText}>Privacy Policy</Text>
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default LoginScreen;