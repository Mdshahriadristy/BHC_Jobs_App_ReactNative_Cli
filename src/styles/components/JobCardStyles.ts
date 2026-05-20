import {StyleSheet, Dimensions} from 'react-native';
import {COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, SHADOW} from '../../constants/theme';

const CARD_WIDTH = Dimensions.get('window').width * 0.72;

export const jobCardStyles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.base,
    marginRight: SPACING.md,
    flexDirection: 'row',
    alignItems: 'flex-start',
    ...SHADOW.md,
  },
  logoWrapper: {
    width: 52,
    height: 52,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
    overflow: 'hidden',
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: BORDER_RADIUS.sm,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: FONT_SIZE.base,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  company: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
  },
  metaChip: {
    backgroundColor: COLORS.borderLight,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
  },
  typeChip: {
    backgroundColor: COLORS.primaryLight,
  },
  metaText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  typeText: {
    color: COLORS.primary,
  },
  salary: {
    marginTop: SPACING.xs,
    fontSize: FONT_SIZE.sm,
    color: COLORS.secondary,
    fontWeight: '700',
  },
});
