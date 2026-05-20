import React from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import {companyCardStyles} from '../styles/components/CompanyCardStyles';
import {getImageUrl} from '../constants/api';
import {Company} from '../types';

interface CompanyCardProps {
  item: Company;
  onPress?: (item: Company) => void;
}

const CompanyCard: React.FC<CompanyCardProps> = ({item, onPress}) => {
  const imageUrl = getImageUrl('COMPANY', item.image);

  return (
    <TouchableOpacity
      style={companyCardStyles.container}
      onPress={() => onPress?.(item)}
      activeOpacity={0.85}>
      <View style={companyCardStyles.logoBox}>
        <Image
          source={{uri: imageUrl}}
          style={companyCardStyles.logo}
          resizeMode="contain"
        />
      </View>
      <Text style={companyCardStyles.name} numberOfLines={2}>
        {item.name}
      </Text>
      {item.location ? (
        <Text style={companyCardStyles.location} numberOfLines={1}>
          📍 {item.location}
        </Text>
      ) : null}
      {item.total_jobs !== undefined ? (
        <View style={companyCardStyles.jobsBadge}>
          <Text style={companyCardStyles.jobsBadgeText}>
            {item.total_jobs} Open Jobs
          </Text>
        </View>
      ) : null}
    </TouchableOpacity>
  );
};

export default CompanyCard;
