import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
} from 'react-native';
import {heroBannerStyles} from '../styles/components/HeroBannerStyles';

const {width} = Dimensions.get('window');

interface HeroBannerProps {
  onSearch?: () => void;
  onLogin?: () => void;
}

const HeroBanner: React.FC<HeroBannerProps> = ({onSearch, onLogin}) => {
  return (
    <View style={heroBannerStyles.container}>
      {/* Gradient Background */}
      <View style={heroBannerStyles.gradientBg}>
        {/* Decorative circles */}
        <View style={heroBannerStyles.circle1} />
        <View style={heroBannerStyles.circle2} />
        <View style={heroBannerStyles.circle3} />

        {/* Content */}
        <View style={heroBannerStyles.content}>
          <View style={heroBannerStyles.badgeRow}>
            <View style={heroBannerStyles.badge}>
              <Text style={heroBannerStyles.badgeText}> #1 Job Platform</Text>
            </View>
          </View>

          <Text style={heroBannerStyles.headline}>
            Find Your{'\n'}
            <Text style={heroBannerStyles.highlightText}>Dream Job</Text>
            {'\n'}Today
          </Text>
          <Text style={heroBannerStyles.subtext}>
            Connecting talented professionals with{'\n'}top companies across Bangladesh
          </Text>

          {/* Stats Row */}
          <View style={heroBannerStyles.statsRow}>
            <View style={heroBannerStyles.statItem}>
              <Text style={heroBannerStyles.statNumber}>10K+</Text>
              <Text style={heroBannerStyles.statLabel}>Jobs</Text>
            </View>
            <View style={heroBannerStyles.statDivider} />
            <View style={heroBannerStyles.statItem}>
              <Text style={heroBannerStyles.statNumber}>5K+</Text>
              <Text style={heroBannerStyles.statLabel}>Companies</Text>
            </View>
            <View style={heroBannerStyles.statDivider} />
            <View style={heroBannerStyles.statItem}>
              <Text style={heroBannerStyles.statNumber}>50K+</Text>
              <Text style={heroBannerStyles.statLabel}>Job Seekers</Text>
            </View>
          </View>

          {/* CTA Buttons */}
          <View style={heroBannerStyles.ctaRow}>
            <TouchableOpacity
              style={heroBannerStyles.primaryBtn}
              onPress={onSearch}
              activeOpacity={0.85}>
              <Text style={heroBannerStyles.primaryBtnText}>Explore Jobs</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={heroBannerStyles.secondaryBtn}
              onPress={onLogin}
              activeOpacity={0.85}>
              <Text style={heroBannerStyles.secondaryBtnText}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default HeroBanner;
