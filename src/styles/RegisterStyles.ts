import {StyleSheet} from 'react-native';
import {COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, SHADOW} from '../constants/theme';

export const registerStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  contentContainer: {
    flexGrow: 1,
    paddingBottom: SPACING.xxxl,
  },

  // ── Header ───────────────────────────────────────────────────────────────────
  header: {
    backgroundColor: COLORS.primaryDark,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xxxl,
    overflow: 'hidden',
    position: 'relative',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.18)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
    zIndex: 2,
  },
  backArrow: {
    fontSize: 20,
    color: COLORS.white,
    fontWeight: '700',
  },
  decorCircle1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.05)',
    top: -50,
    right: -50,
  },
  decorCircle2: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(0, 201, 167, 0.2)',
    bottom: 20,
    right: 30,
  },
  headerContent: {
    zIndex: 2,
  },
  logoContainer: {
    marginBottom: SPACING.md,
  },
  logoText: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: '900',
    color: COLORS.white,
    letterSpacing: 3,
    lineHeight: 28,
  },
  logoSub: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    color: '#FFD166',
    letterSpacing: 5,
    textTransform: 'uppercase',
  },
  headerTitle: {
    fontSize: FONT_SIZE.xxxl,
    fontWeight: '800',
    color: COLORS.white,
    marginBottom: SPACING.sm,
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: FONT_SIZE.sm,
    color: 'rgba(255,255,255,0.78)',
    lineHeight: 20,
  },

  // ── Progress ──────────────────────────────────────────────────────────────────
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xxxl,
    marginTop: SPACING.xl,
    marginBottom: SPACING.sm,
  },
  progressItem: {
    alignItems: 'center',
    gap: SPACING.xs,
  },
  progressDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressDotActive: {
    backgroundColor: COLORS.primary,
  },
  progressDotText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    color: COLORS.white,
  },
  progressLabel: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    color: COLORS.primary,
  },
  progressLine: {
    flex: 1,
    height: 2,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.sm,
    marginBottom: SPACING.xl,
  },

  // ── Form Card ─────────────────────────────────────────────────────────────────
  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.xl,
    margin: SPACING.base,
    marginTop: -SPACING.xl,
    padding: SPACING.xl,
    ...SHADOW.lg,
  },
  formTitle: {
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xl,
    letterSpacing: -0.2,
  },

  // ── Password Strength ─────────────────────────────────────────────────────────
  strengthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: -SPACING.sm,
    marginBottom: SPACING.base,
    gap: SPACING.sm,
  },
  strengthBar: {
    flex: 1,
    height: 4,
    backgroundColor: COLORS.borderLight,
    borderRadius: BORDER_RADIUS.full,
    overflow: 'hidden',
  },
  strengthFill: {
    height: '100%',
    borderRadius: BORDER_RADIUS.full,
  },
  strengthLabel: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    width: 50,
  },

  // ── Agreement ─────────────────────────────────────────────────────────────────
  agreementBox: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.base,
  },
  agreementText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textSecondary,
    lineHeight: 18,
    textAlign: 'center',
  },
  agreementLink: {
    color: COLORS.primary,
    fontWeight: '700',
  },

  // ── Register Button ───────────────────────────────────────────────────────────
  registerBtn: {
    backgroundColor: COLORS.secondary,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.base + 2,
    alignItems: 'center',
    marginTop: SPACING.sm,
    shadowColor: COLORS.secondary,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  registerBtnDisabled: {
    backgroundColor: COLORS.textMuted,
    shadowOpacity: 0,
  },
  btnLoaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  registerBtnText: {
    fontSize: FONT_SIZE.base,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: 0.2,
  },

  // ── Divider ───────────────────────────────────────────────────────────────────
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SPACING.xl,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  dividerText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textMuted,
    marginHorizontal: SPACING.sm,
  },

  // ── Login Button ──────────────────────────────────────────────────────────────
  loginBtn: {
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.base,
    alignItems: 'center',
  },
  loginBtnText: {
    fontSize: FONT_SIZE.base,
    fontWeight: '700',
    color: COLORS.primary,
  },
});
