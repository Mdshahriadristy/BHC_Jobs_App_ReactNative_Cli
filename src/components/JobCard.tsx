import React from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import {jobCardStyles} from '../styles/components/JobCardStyles';
import {getImageUrl} from '../constants/api';
import {Job} from '../types';

interface JobCardProps {
  item: Job;
  onPress?: (item: Job) => void;
}

const JobCard: React.FC<JobCardProps> = ({item, onPress}) => {
  const imageUrl = getImageUrl('JOB', item.image);

  return (
    <TouchableOpacity
      style={jobCardStyles.container}
      onPress={() => onPress?.(item)}
      activeOpacity={0.85}>
      <View style={jobCardStyles.logoWrapper}>
        <Image
          source={{uri: imageUrl}}
          style={jobCardStyles.logo}
          resizeMode="contain"
        />
      </View>
      <View style={jobCardStyles.info}>
        <Text style={jobCardStyles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={jobCardStyles.company} numberOfLines={1}>
          {item.company_name || item.company || 'Company'}
        </Text>
        <View style={jobCardStyles.metaRow}>
          {item.location ? (
            <View style={jobCardStyles.metaChip}>
              <Text style={jobCardStyles.metaText}> {item.location}</Text>
            </View>
          ) : null}
          {item.job_type ? (
            <View style={[jobCardStyles.metaChip, jobCardStyles.typeChip]}>
              <Text style={[jobCardStyles.metaText, jobCardStyles.typeText]}>
                {item.job_type}
              </Text>
            </View>
          ) : null}
        </View>
        {item.salary ? (
          <Text style={jobCardStyles.salary}>{item.salary}</Text>
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

export default JobCard;
