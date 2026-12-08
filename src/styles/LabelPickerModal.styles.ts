import { StyleSheet } from 'react-native';
import { spacing, colors } from './theme';

export const styles = StyleSheet.create({
  // "[tag] 9 labels · 24 habits organized" row under the search bar
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    paddingHorizontal: spacing.xs,
  },
  statsCount: {
    marginLeft: spacing.sm,
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  statsMuted: {
    fontSize: 15,
    color: colors.textMuted,
  },
  // All / Recent Used / Most Used / Unused pills
  filterRow: {
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  filterPill: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 24,
    backgroundColor: colors.inputBackground,
  },
  filterPillActive: {
    backgroundColor: colors.primary,
  },
  filterText: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.text,
  },
  filterTextActive: {
    color: colors.onPrimary,
    fontWeight: '600',
  },
  // Vertical list of label cards
  chipGrid: {
    flexDirection: 'column',
    gap: 12,
    marginTop: spacing.md,
  },
  // White card with a colored stripe on the left (color set inline)
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 14,
    paddingLeft: 14,
    paddingRight: spacing.md,
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: 'transparent',
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  chipSelected: {
    borderColor: colors.primary,
  },
  // Soft tinted square behind the label icon (tint set inline)
  chipIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Name on top, habit count underneath; fills the space before the menu button
  chipBody: {
    flex: 1,
  },
  chipText: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
  },
  chipSubtext: {
    marginTop: 2,
    fontSize: 14,
    color: colors.textMuted,
  },
  checkBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: 16,
    borderWidth: 2,
    borderStyle: 'dashed',
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
  },
  createButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.primary,
  },
});
