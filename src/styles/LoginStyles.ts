import {StyleSheet, Dimensions} from 'react-native';
import {COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, SHADOW} from '../constants/theme';

const {width} = Dimensions.get('window');

export const loginStyles = StyleSheet.create({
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
    backgroundColor: COLORS.primary,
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
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.06)',
    top: -40,
    right: -40,
  },
  decorCircle2: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 107, 44, 0.25)',
    bottom: 30,
    right: 60,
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

  // ── Button ────────────────────────────────────────────────────────────────────
  loginBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.base + 2,
    alignItems: 'center',
    marginTop: SPACING.sm,
    ...SHADOW.md,
  },
  loginBtnDisabled: {
    backgroundColor: COLORS.textMuted,
  },
  btnLoaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loginBtnText: {
    fontSize: FONT_SIZE.base,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: 0.3,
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

  // ── Register Button ───────────────────────────────────────────────────────────
  registerBtn: {
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.base,
    alignItems: 'center',
  },
  registerBtnText: {
    fontSize: FONT_SIZE.base,
    fontWeight: '700',
    color: COLORS.primary,
  },

  // ── Footer ────────────────────────────────────────────────────────────────────
  footerNote: {
    textAlign: 'center',
    fontSize: FONT_SIZE.xs,
    color: COLORS.textMuted,
    marginTop: SPACING.xl,
    paddingHorizontal: SPACING.xl,
    lineHeight: 18,
  },
  linkText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
});
