import {StyleSheet} from 'react-native';
import {COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, SHADOW} from '../constants/theme';

export const landingStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  // ── Navbar ────
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.base,
    paddingBottom: SPACING.md,
  },
  navLogo: {
    fontSize: FONT_SIZE.xl,
    fontWeight: '900',
    color: COLORS.white,
    letterSpacing: 2,
    lineHeight: 24,
  },
  navLogoSub: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    color: '#FFD166',
    letterSpacing: 4,
    textTransform: 'uppercase',
  },
  navActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  navLoginBtn: {
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  navLoginText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    color: COLORS.white,
  },
  navRegBtn: {
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.secondary,
  },
  navRegText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    color: COLORS.white,
  },

  // ── Error ────────────────────────────────────────────────────────────────────
  errorBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF5F5',
    borderLeftWidth: 4,
    borderLeftColor: COLORS.error,
    marginHorizontal: SPACING.base,
    marginBottom: SPACING.base,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
  },
  errorText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.error,
    flex: 1,
  },
  retryText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    color: COLORS.primary,
    marginLeft: SPACING.md,
  },

  // ── Sections
  section: {
    marginBottom: SPACING.xxl,
  },

  // ── Industry Grid 
  industryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.base,
    gap: SPACING.md,
  },

  // ── Jobs Horizontal List
  jobsFlatList: {
    marginBottom: SPACING.base,
  },
  jobsList: {
    paddingHorizontal: SPACING.base,
    paddingBottom: SPACING.sm,
  },

  // ── Company Grid ──────────────────────────────────────────────────────────────
  companyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.base,
    gap: SPACING.md,
  },

  // ── Footer ────────────────────────────────────────────────────────────────────
  footer: {
    backgroundColor: COLORS.primaryDark,
    alignItems: 'center',
    padding: SPACING.xl,
    paddingBottom: SPACING.xxxl,
  },
  footerLogo: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: '900',
    color: COLORS.white,
    letterSpacing: 2,
  },
  footerTagline: {
    fontSize: FONT_SIZE.sm,
    color: 'rgba(255,255,255,0.7)',
    marginTop: SPACING.xs,
  },
  footerDivider: {
    width: 60,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginVertical: SPACING.base,
  },
  footerCopy: {
    fontSize: FONT_SIZE.xs,
    color: 'rgba(255,255,255,0.45)',
  },
});
