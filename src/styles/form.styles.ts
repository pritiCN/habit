import { StyleSheet } from 'react-native';
import { spacing, colors } from './theme';

export const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    paddingBottom: spacing.lg * 2,
  },
  // Green header that runs edge to edge; the first card overlaps its bottom
  hero: {
    marginTop: -spacing.md,
    marginHorizontal: -spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl + spacing.md,
    marginBottom: -spacing.lg,
    backgroundColor: '#eefaf1',
    overflow: 'hidden',
  },
  heroImage: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: -50,
    width: '100%',
    height: undefined,
    aspectRatio: 2,
  },
  header: {
    marginBottom: 0,
  },
  // Title block on the left, round + button on the right
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroText: {
    flex: 1,
  },
  addButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    elevation: 4,
    shadowColor: colors.shadow,
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 15,
    color: '#4b5563',
    marginBottom: 0,
  },
  fieldGroup: {
    marginBottom: 12,
    padding: 14,
    borderRadius: 16,
  },
  // Title on the left, control (toggle) on the right
  spaceBetween: {
    justifyContent: 'space-between',
  },
  // Grey value box with [icon] text ...... [chevron]
  valueFieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  saveButton: {
    borderRadius: 28,
    paddingVertical: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  label: {
    marginBottom: spacing.sm,
  },
  iconSelected: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  // "[tag] 9 labels · 24 habits organized" row under the hero
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.lg + spacing.sm,
    marginBottom: spacing.md,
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
});
