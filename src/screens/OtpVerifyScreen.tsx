import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RouteProp} from '@react-navigation/native';
import {RootStackParamList} from '../types';
import {verifyOtp} from '../api/apiService';
import {otpStyles} from '../styles/OtpStyles';
import {COLORS} from '../constants/theme';
import {SafeAreaView} from 'react-native-safe-area-context';

type OtpNavProp = NativeStackNavigationProp<RootStackParamList, 'OtpVerify'>;
type OtpRouteProp = RouteProp<RootStackParamList, 'OtpVerify'>;

interface Props {
  navigation: OtpNavProp;
  route: OtpRouteProp;
}

const OTP_LENGTH = 6;

const OtpVerifyScreen: React.FC<Props> = ({navigation, route}) => {
  const {phone} = route.params;
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [loading, setLoading] = useState<boolean>(false);
  const [timer, setTimer] = useState<number>(60);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  // ─── Countdown timer 
  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  // ─── OTP input handler
  const handleOtpChange = (value: string, index: number) => {
    const cleaned = value.replace(/[^0-9]/g, '').slice(0, 1);
    const newOtp = [...otp];
    newOtp[index] = cleaned;
    setOtp(newOtp);

    // Auto-focus next
    if (cleaned && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const otpCode = otp.join('');
  const isComplete = otpCode.length === OTP_LENGTH;

  // ─── Verify ─
  const handleVerify = async () => {
    if (!isComplete) {
      Alert.alert('Incomplete OTP', 'Please enter the full 6-digit code.');
      return;
    }

    try {
      setLoading(true);
      const response = await verifyOtp({phone, otp: otpCode});

      if (response.success) {
        Alert.alert(
          'Verified! 🎉',
          'Your account has been created successfully!',
          [{text: 'Go to Login', onPress: () => navigation.navigate('Login')}],
        );
      } else {
        Alert.alert('Invalid OTP', response.message || 'The code you entered is incorrect.');
        setOtp(Array(OTP_LENGTH).fill(''));
        inputRefs.current[0]?.focus();
      }
    } catch (err: any) {
      Alert.alert('Error', err?.message || 'Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={otpStyles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={otpStyles.container}>
          {/* Header */}
          <View style={otpStyles.header}>
            <TouchableOpacity
              style={otpStyles.backBtn}
              onPress={() => navigation.goBack()}>
              <Text style={otpStyles.backArrow}>←</Text>
            </TouchableOpacity>
            <View style={otpStyles.decorCircle1} />
            <View style={otpStyles.decorCircle2} />
            <View style={otpStyles.otpIcon}>
              <Text style={otpStyles.otpIconText}>📱</Text>
            </View>
            <Text style={otpStyles.headerTitle}>OTP Verification</Text>
            <Text style={otpStyles.headerSubtitle}>
              We've sent a 6-digit code to{'\n'}
              <Text style={otpStyles.phoneHighlight}>{phone}</Text>
            </Text>
          </View>

          {/* OTP Box */}
          <View style={otpStyles.card}>
            <Text style={otpStyles.cardTitle}>Enter Verification Code</Text>

            {/* OTP Inputs */}
            <View style={otpStyles.otpRow}>
              {Array(OTP_LENGTH)
                .fill(0)
                .map((_, index) => (
                  <TextInput
                    key={index}
                    ref={ref => {
                      inputRefs.current[index] = ref;
                    }}
                    style={[
                      otpStyles.otpInput,
                      otp[index] ? otpStyles.otpInputFilled : null,
                    ]}
                    value={otp[index]}
                    onChangeText={value => handleOtpChange(value, index)}
                    onKeyPress={({nativeEvent}) =>
                      handleKeyPress(nativeEvent.key, index)
                    }
                    keyboardType="number-pad"
                    maxLength={1}
                    textAlign="center"
                    returnKeyType="next"
                    selectTextOnFocus
                  />
                ))}
            </View>

            {/* Timer */}
            <View style={otpStyles.timerRow}>
              {timer > 0 ? (
                <Text style={otpStyles.timerText}>
                  Resend code in{' '}
                  <Text style={otpStyles.timerCount}>
                    {String(Math.floor(timer / 60)).padStart(2, '0')}:
                    {String(timer % 60).padStart(2, '0')}
                  </Text>
                </Text>
              ) : (
                <TouchableOpacity onPress={() => setTimer(60)}>
                  <Text style={otpStyles.resendText}>Resend OTP</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Verify Button */}
            <TouchableOpacity
              style={[
                otpStyles.verifyBtn,
                (!isComplete || loading) && otpStyles.verifyBtnDisabled,
              ]}
              onPress={handleVerify}
              disabled={!isComplete || loading}
              activeOpacity={0.85}>
              {loading ? (
                <View style={otpStyles.btnLoaderRow}>
                  <ActivityIndicator size="small" color={COLORS.white} />
                  <Text style={otpStyles.verifyBtnText}>  Verifying...</Text>
                </View>
              ) : (
                <Text style={otpStyles.verifyBtnText}>Verify & Continue ✓</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={otpStyles.changeBtn}
              onPress={() => navigation.goBack()}>
              <Text style={otpStyles.changeBtnText}>Change Phone Number</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default OtpVerifyScreen;
