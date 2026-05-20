import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {sectionHeaderStyles} from '../styles/components/SectionHeaderStyles';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  onSeeAll?: () => void;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  onSeeAll,
}) => {
  return (
    <View style={sectionHeaderStyles.container}>
      <View style={sectionHeaderStyles.left}>
        <View style={sectionHeaderStyles.accent} />
        <View>
          <Text style={sectionHeaderStyles.title}>{title}</Text>
          {subtitle ? (
            <Text style={sectionHeaderStyles.subtitle}>{subtitle}</Text>
          ) : null}
        </View>
      </View>
      {onSeeAll ? (
        <TouchableOpacity onPress={onSeeAll} activeOpacity={0.7}>
          <Text style={sectionHeaderStyles.seeAll}>See All</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

export default SectionHeader;
