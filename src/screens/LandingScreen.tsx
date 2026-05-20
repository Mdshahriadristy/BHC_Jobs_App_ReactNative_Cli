import React from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  StatusBar,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useLandingData } from '../hooks/useLandingData';
import HeroBanner from '../components/HeroBanner';
import SectionHeader from '../components/SectionHeader';
import IndustryCard from '../components/IndustryCard';
import JobCard from '../components/JobCard';
import CompanyCard from '../components/CompanyCard';
import Loader from '../components/Loader';
import { landingStyles } from '../styles/LandingStyles';
import { COLORS } from '../constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';

type LandingScreenNavProp = NativeStackNavigationProp<
  RootStackParamList,
  'Landing'
>;

interface Props {
  navigation: LandingScreenNavProp;
}

const LandingScreen: React.FC<Props> = ({ navigation }) => {
  const { industries, jobs, companies, loading, error, refetch } =
    useLandingData();
  const [refreshing, setRefreshing] = React.useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const renderHeader = () => (
    <>
      {/* Top Navbar */}
      <View style={landingStyles.navbar}>
        <View>
          <Text style={landingStyles.navLogo}>BHC</Text>
          <Text style={landingStyles.navLogoSub}>Jobs</Text>
        </View>
        <View style={landingStyles.navActions}>
          <TouchableOpacity
            style={landingStyles.navLoginBtn}
            onPress={() => navigation.navigate('Login')}
            activeOpacity={0.8}
          >
            <Text style={landingStyles.navLoginText}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={landingStyles.navRegBtn}
            onPress={() => navigation.navigate('Register')}
            activeOpacity={0.8}
          >
            <Text style={landingStyles.navRegText}>Register</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Hero Banner */}
      <HeroBanner
        onSearch={() => {}}
        onLogin={() => navigation.navigate('Login')}
      />

      {/* Error Banner */}
      {error ? (
        <View style={landingStyles.errorBanner}>
          <Text style={landingStyles.errorText}>⚠️ {error}</Text>
          <TouchableOpacity onPress={refetch}>
            <Text style={landingStyles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      {/* Loading indicator */}
      {loading && <Loader message="Fetching opportunities..." />}

      {/* ── Popular Industries ────*/}
      {!loading && industries.length > 0 && (
        <View style={landingStyles.section}>
          <SectionHeader
            title="Popular Industries"
            subtitle={`${industries.length} categories available`}
            onSeeAll={() => {}}
          />
          <View style={landingStyles.industryGrid}>
            {industries.slice(0, 6).map((item, idx) => (
              <IndustryCard
                key={`industry-${item.id}-${idx}`}
                item={item}
                onPress={() => {}}
              />
            ))}
          </View>
        </View>
      )}

      {/* ── Recommended Jobs ──────*/}
      {!loading && jobs.length > 0 && (
        <View style={landingStyles.section}>
          <SectionHeader
            title="Recommended Jobs"
            subtitle="Handpicked just for you"
            onSeeAll={() => {}}
          />
        </View>
      )}
    </>
  );

  const renderJobsSection = () => {
    if (loading || jobs.length === 0) return null;
    return (
      <FlatList
        data={jobs.slice(0, 8)}
        keyExtractor={(item, idx) => `job-${item.id}-${idx}`}
        renderItem={({ item }) => <JobCard item={item} onPress={() => {}} />}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={landingStyles.jobsList}
        style={landingStyles.jobsFlatList}
      />
    );
  };

  const renderCompaniesSection = () => {
    if (loading || companies.length === 0) return null;
    return (
      <View style={landingStyles.section}>
        <SectionHeader
          title="Popular Companies"
          subtitle={`${companies.length} companies hiring`}
          onSeeAll={() => {}}
        />
        <View style={landingStyles.companyGrid}>
          {companies.slice(0, 6).map((item, idx) => (
            <CompanyCard
              key={`company-${item.id}-${idx}`}
              item={item}
              onPress={() => {}}
            />
          ))}
        </View>
      </View>
    );
  };

  const renderFooter = () => (
    <View style={landingStyles.footer}>
      <Text style={landingStyles.footerLogo}>BHCJobs</Text>
      <Text style={landingStyles.footerTagline}>
        Your career starts here 🚀
      </Text>
      <View style={landingStyles.footerDivider} />
      <Text style={landingStyles.footerCopy}>
        © 2025 BHCJobs. All rights reserved.
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={landingStyles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <ScrollView
        style={landingStyles.container}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
      >
        {renderHeader()}
        {renderJobsSection()}
        {renderCompaniesSection()}
        {renderFooter()}
      </ScrollView>
    </SafeAreaView>
  );
};

export default LandingScreen;
