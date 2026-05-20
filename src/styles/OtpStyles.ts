import {StyleSheet, Dimensions} from 'react-native';
import {COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, SHADOW} from '../constants/theme';

const {width} = Dimensions.get('window');

export const otpStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  // ── Header ───────────────────────────────────────────────────────────────────
  header: {
    backgroundColor: COLORS.accent,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xxxl,
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  backBtn: {
    position: 'absolute',
    top: SPACING.lg,
    left: SPACING.xl,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  backArrow: {
    fontSize: 20,
    color: COLORS.white,
    fontWeight: '700',
  },
  decorCircle1: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(255,255,255,0.1)',
    top: -40,
    right: -30,
  },
  decorCircle2: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.08)',
    bottom: 10,
    left: -20,
  },
  otpIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: SPACING.lg,
    marginBottom: SPACING.md,
  },
  otpIconText: {
    fontSize: 32,
  },
  headerTitle: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: '800',
    color: COLORS.white,
    marginBottom: SPACING.sm,
    letterSpacing: -0.3,
  },
  headerSubtitle: {
    fontSize: FONT_SIZE.sm,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    lineHeight: 22,
  },
  phoneHighlight: {
    color: COLORS.white,
    fontWeight: '800',
  },

  // ── Card ──────────────────────────────────────────────────────────────────────
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.xl,
    margin: SPACING.base,
    marginTop: -SPACING.xl,
    padding: SPACING.xl,
    ...SHADOW.lg,
  },
  cardTitle: {
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },

  // ── OTP Inputs ────────────────────────────────────────────────────────────────
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.xl,
  },
  otpInput: {
    width: (width - SPACING.base * 2 - SPACING.xl * 2 - SPACING.sm * 5) / 6,
    height: 54,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
    color: COLORS.textPrimary,
    backgroundColor: COLORS.background,
    textAlign: 'center',
  },
  otpInputFilled: {
    borderColor: COLORS.accent,
    backgroundColor: '#E8FBF6',
    color: COLORS.accent,
  },

  // ── Timer ─────────────────────────────────────────────────────────────────────
  timerRow: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  timerText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textMuted,
  },
  timerCount: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  resendText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    color: COLORS.secondary,
  },

  // ── Buttons ───────────────────────────────────────────────────────────────────
  verifyBtn: {
    backgroundColor: COLORS.accent,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.base + 2,
    alignItems: 'center',
    marginBottom: SPACING.md,
    shadowColor: COLORS.accent,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  verifyBtnDisabled: {
    backgroundColor: COLORS.textMuted,
    shadowOpacity: 0,
  },
  btnLoaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  verifyBtnText: {
    fontSize: FONT_SIZE.base,
    fontWeight: '800',
    color: COLORS.white,
  },
  changeBtn: {
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  changeBtnText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
});
