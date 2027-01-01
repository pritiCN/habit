import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from './theme';

export const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    paddingBottom: spacing.lg * 2,
    gap: spacing.md,   // space between sections (hero, header card, progress card, ...)
  },
  // Header tinted with the habit's color, edge to edge
  hero: {
    marginTop: -spacing.md,
    marginHorizontal: -spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
    overflow: 'hidden',
  },
  // Wave recolored to the habit color (tintColor), kept faint
  heroImage: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: -50,
    width: '100%',
    height: undefined,
    aspectRatio: 2,
    opacity: 0.25,
  },
  // [back] ............ [more]
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  // [title] ............ [habit icon]
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    flex: 1,
  },

  // ----- Header card: [icon box] [name/status, meta, labels] / description -----
  cardRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  // Tinted square behind the habit icon; set backgroundColor inline
  iconBox: {
    width: 80,
    height: 80,
    borderRadius: radius.md + 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    gap: spacing.sm,
  },
  // [name] ........ [status badge]
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  name: {
    flexShrink: 1,
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 13,
    color: colors.textMuted,
  },
  description: {
    marginTop: spacing.md,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textMuted,
  },

  // ----- Today's progress card -----
  progressCard: {
    gap: spacing.md,
  },
  // 6 / 8 (75%)
  countRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.sm,
  },
  countValue: {
    fontSize: 36,
    fontWeight: '800',
    color: colors.text,
  },
  countPercent: {
    fontSize: 18,
    color: colors.textMuted,
  },
  completedBadge: {
    backgroundColor: `${colors.success}1A`,
  },
  completedText: {
    fontWeight: '600',
  },

  // ----- Statistics card: heading + 2x2 grid of stat tiles -----
  statsCard: {
    gap: spacing.md,
  },
  // [icon] [title / value / caption] - wraps the text under the icon on narrow screens
  statTile: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    gap: spacing.sm + 4,
  },
  statText: {
    flexGrow: 1,
    flexBasis: 90,
    gap: 2,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
  },

  // ----- Activity card: segmented tabs [Calendar | History] -----
  tabBar: {
    flexDirection: 'row',
    marginTop: spacing.md,
    padding: spacing.xs,
    gap: spacing.xs,
    borderRadius: radius.md,
    backgroundColor: colors.inputBackground,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
  },
  // Selected tab: white pill with a soft shadow
  tabActive: {
    backgroundColor: colors.surface,
    elevation: 1,
    shadowColor: colors.shadow,
    shadowOpacity: 0.06,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textMuted,
  },
  tabTextActive: {
    fontWeight: '600',
  },

  // ----- Activity calendar: one day cell (done tint set inline with the habit color) -----
  calendarDay: {
    width: 36,
    minHeight: 36,
    paddingVertical: 4,  // space inside the box, above and below the date
    marginHorizontal: 2, // small gap between neighbouring days
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
  },
  // "2/3" under the date on partly done days
  calendarProgressText: {
    fontSize: 10,
  },

  // ----- Vertical bar chart: barChart > barColumn > [barTrack > barFill] + labels -----
  // Set barFill height (%) and backgroundColor inline
  barChart: {
    flexDirection: 'row',
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
  },
  barTrack: {
    width: 20,
    height: 120,
    borderRadius: radius.sm,
    overflow: 'hidden',
    justifyContent: 'flex-end',   // fill from the bottom
    backgroundColor: colors.inputBackground,
  },
  barFill: {
    width: '100%',
    borderRadius: radius.sm,
  },
  // Soft grey box under the chart; combine with common.tile
  summaryTile: {
    backgroundColor: colors.background,
    borderColor: colors.inputBackground,
  },
});
