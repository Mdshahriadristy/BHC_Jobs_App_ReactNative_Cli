import React from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import {industryCardStyles} from '../styles/components/IndustryCardStyles';
import {getImageUrl} from '../constants/api';
import {Industry} from '../types';

interface IndustryCardProps {
  item: Industry;
  onPress?: (item: Industry) => void;
}

const IndustryCard: React.FC<IndustryCardProps> = ({item, onPress}) => {
  const imageUrl = getImageUrl('INDUSTRY', item.image);

  return (
    <TouchableOpacity
      style={industryCardStyles.container}
      onPress={() => onPress?.(item)}
      activeOpacity={0.85}>
      <View style={industryCardStyles.imageWrapper}>
        <Image
          source={{uri: imageUrl}}
          style={industryCardStyles.image}
          resizeMode="cover"
          
        />
        <View style={industryCardStyles.overlay} />
      </View>
      <View style={industryCardStyles.infoBox}>
        <Text style={industryCardStyles.name} numberOfLines={2}>
          {item.name}
        </Text>
        {item.total_jobs !== undefined && (
          <Text style={industryCardStyles.jobCount}>
            {item.total_jobs} Jobs
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default IndustryCard;
