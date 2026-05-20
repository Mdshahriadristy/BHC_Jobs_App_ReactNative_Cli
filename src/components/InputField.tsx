import React from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  TextInputProps,
} from 'react-native';
import {inputFieldStyles} from '../styles/components/InputFieldStyles';

interface InputFieldProps extends TextInputProps {
  label: string;
  error?: string;
  isPassword?: boolean;
  leftIcon?: string;
  required?: boolean;
}

export default function InputField({
  label,
  error,
  isPassword = false,
  leftIcon,
  required = false,
  ...props
}: InputFieldProps) {
  const [showPassword, setShowPassword] = React.useState<boolean>(false);

  return (
    <View style={inputFieldStyles.wrapper}>
      <Text style={inputFieldStyles.label}>
        {label}
        {required && <Text style={inputFieldStyles.required}> *</Text>}
      </Text>

      <View
        style={[
          inputFieldStyles.inputContainer,
          !!error && inputFieldStyles.errorBorder,
        ]}>

        {leftIcon && (
          <Text style={inputFieldStyles.leftIconEmoji}>{leftIcon}</Text>
        )}

        <TextInput
          style={inputFieldStyles.input}
          secureTextEntry={isPassword && !showPassword}
          placeholderTextColor="#A0AEC0"
          {...props}
        />

        {isPassword && (
          <TouchableOpacity
            onPress={() => setShowPassword(prev => !prev)}
            style={inputFieldStyles.eyeBtn}
            activeOpacity={0.7}>
            <Text style={{fontSize: 18, color: '#A0AEC0'}}>
              {showPassword ? '🙈' : '👁️'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {error ? (
        <Text style={inputFieldStyles.errorText}>{error}</Text>
      ) : null}
    </View>
  );
}