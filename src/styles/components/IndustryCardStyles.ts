import {StyleSheet, Dimensions} from 'react-native';
import {COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, SHADOW} from '../../constants/theme';

const CARD_WIDTH = (Dimensions.get('window').width - SPACING.base * 2 - SPACING.md) / 2;

export const industryCardStyles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.white,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    ...SHADOW.md,
  },
  imageWrapper: {
    width: '100%',
    height: 100,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,87,184,0.18)',
  },
  infoBox: {
    padding: SPACING.md,
  },
  name: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    color: COLORS.textPrimary,
    lineHeight: 18,
  },
  jobCount: {
    marginTop: SPACING.xs,
    fontSize: FONT_SIZE.xs,
    color: COLORS.primary,
    fontWeight: '600',
  },
});
