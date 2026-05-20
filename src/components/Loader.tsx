import React from 'react';
import {View, ActivityIndicator, Text} from 'react-native';
import {loaderStyles} from '../styles/components/LoaderStyles';
import {COLORS} from '../constants/theme';

interface LoaderProps {
  message?: string;
  size?: 'small' | 'large';
  fullScreen?: boolean;
}

const Loader: React.FC<LoaderProps> = ({
  message = 'Loading...',
  size = 'large',
  fullScreen = false,
}) => {
  return (
    <View style={[loaderStyles.container, fullScreen && loaderStyles.fullScreen]}>
      <View style={loaderStyles.card}>
        <ActivityIndicator size={size} color={COLORS.primary} />
        {message ? <Text style={loaderStyles.message}>{message}</Text> : null}
      </View>
    </View>
  );
};

export default Loader;
