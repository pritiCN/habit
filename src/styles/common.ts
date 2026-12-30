import { StyleSheet } from 'react-native';
import { colors, spacing, radius, typography } from './theme';

export const common = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radius.md,
    marginBottom: spacing.sm,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  panel: {
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radius.md,
    elevation: 1,
    shadowColor: colors.shadow,
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  button: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: colors.onPrimary,
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  headerTitle: {
    flex: 1, // fill the space between the two sides
    textAlign: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  iconSquare: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.inputBackground,
  },
  title: {
    ...typography.title,
    color: colors.text,
  },
  bodyText: {
    ...typography.body,
    color: colors.text,
  },
  subtitle: {
    ...typography.caption,
  },
  // One tappable row in a menu or list
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
  // Thin line under a list row; combine with rowBetween/menuItem
  rowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  // Bordered group of menu rows: menuGroup > [menuItem, divider, menuItem, ...]
  menuGroup: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    marginTop: spacing.md,
  },
  // Settings-style row: [icon][title/subtitle] ........ [badge][chevron]
  // Combine rowMain with buttonRow so the text side takes the free space
  rowMain: {
    flex: 1,
  },
  // Fixed width so text lines up across rows whatever the icon's width
  rowIcon: {
    width: 28,
    alignItems: 'center',
  },
  rowTitle: {
    marginBottom: 2,
  },
  // Keep a row's icon at the top when the row is taller than the icon
  alignTop: {
    alignSelf: 'flex-start',
  },
  // Grey box showing a picked value under a row title (time, date, ...)
  // valueField > valueText
  valueField: {
    marginTop: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.inputBackground,
  },
  valueText: {
    fontSize: 16,
    color: colors.text,
  },
  // Full-width buttons stacked vertically: buttonStack > [button, buttonLg]
  buttonStack: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  buttonLg: {
    paddingVertical: spacing.md,
  },
  buttonLgText: {
    fontSize: 17,
  },
  // Form field header: [icon] Label, sits above an input
  // fieldHeader > [rowIcon > Icon] + [label]
  fieldHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBackground,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    gap: spacing.xs,
  },
  badgeText: {
    fontSize: 13,
    color: colors.textMuted,
  },
  // Wrapping row of chips; combine with rowMain to take the free space
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  // Tinted pill tag: [icon] Text [x]
  // Set backgroundColor (tint) inline, e.g. {backgroundColor: `${color}1A`}
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '500',
  },
  // Section heading text inside a panel/sheet
  heading: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  // Spacing around a section - put on a heading <Text>, or on a <View> wrapping heading + subtitle
  section: {
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  // Text color helpers - combine with label/bodyText, e.g. [common.label, common.textPrimary]
  textPrimary: {
    color: colors.primary,
  },
  textSuccess: {
    color: colors.success,
  },
  textDanger: {
    color: colors.danger,
  },
  // Non-bold part inside a bold label, e.g. <Text style={common.label}>Title <Text style={common.textRegular}>(Optional)</Text></Text>
  textRegular: {
    fontWeight: '400',
    color: colors.textMuted,
  },
  // Bottom sheet modal: sheetOverlay > [panel, sheet] > sheetHandle + content
  sheetOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheet: {
    margin: spacing.md,
    maxHeight: '90%',
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    alignSelf: 'center',
    marginBottom: spacing.sm,
  },
  // Fixed 6-per-row grid at any screen width (pickers)
  // gridSix > gridSixCell > [iconSquare, squareFill]
  gridSix: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -spacing.xs,
  },
  gridSixCell: {
    width: `${100 / 6}%`,
    padding: spacing.xs,
  },
  // Squares that share a row's width equally (e.g. a single row of swatches)
  // [buttonRow, rowMain] > [iconSquare, squareFlex]
  squareFlex: {
    flex: 1,
    width: 'auto',
    height: 'auto',
    aspectRatio: 1,
  },
  // Stretch a fixed-size square (e.g. iconSquare) to fill its cell
  squareFill: {
    width: '100%',
    height: 'auto',
    aspectRatio: 1,
  },
  // Selected state for an option (green border + soft green background)
  tileActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  textOnPrimary: {
    color: colors.onPrimary,
  },
  // Row of equal-size round toggles that share the full width (e.g. weekdays)
  // circleRow > [circle, circleActive?] > Text
  circleRow: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  circle: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.inputBackground,
  },
  circleActive: {
    backgroundColor: colors.primary,
  },
  // Number stepper: [stepperButton -] [stepperValue] [stepperButton +]
  stepperButton: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.inputBackground,
  },
  stepperValue: {
    minWidth: 44,
    height: 36,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  // Centered horizontal row, e.g. time picker columns
  centerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
  },
  // Vertical stepper: [stepperButton ▲] / bigValue / [stepperButton ▼]
  stepperColumn: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  bigValue: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.text,
    minWidth: 56,
    textAlign: 'center',
  },
  // Plain back arrow at the top of a screen, above the title
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: spacing.md,
  },
  // Round icon-only button (close, back, etc.)
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.inputBackground,
  },
  // Smaller, no background - for icons inside cards/rows (e.g. "more" dots)
  // [iconButton, iconButtonPlain]
  iconButtonPlain: {
    width: 28,
    height: 28,
    backgroundColor: 'transparent',
  },
  // Selectable list row: [icon][rowMain: title/subtitle] ........ [radio]
  // Add common.tileActive for the selected state
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  // Radio indicator: [radio, radioActive?] > radioDot (only when active)
  radio: {
    width: 22,
    height: 22,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  radioDot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: colors.onPrimary,
  },
  // Small tinted square behind a card-heading icon; set backgroundColor inline
  // e.g. [common.iconSquareSm, {backgroundColor: `${color}1A`}]
  iconSquareSm: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Row with content pushed to both ends: [left] ........ [right]
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  // Horizontal progress bar: progressTrack > progressFill
  // Set track tint and fill width/color inline
  progressTrack: {
    height: 10,
    borderRadius: 999,
    overflow: 'hidden',
    backgroundColor: colors.inputBackground,
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
  },
  // Two-per-row grid that fills the width: gridTwo > [gridTwoCell, ...]
  gridTwo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  gridTwoCell: {
    flexBasis: '45%',
    flexGrow: 1,
  },
  // Tinted bordered box inside a panel; set backgroundColor/borderColor inline
  // e.g. [common.tile, {backgroundColor: `${color}0D`, borderColor: `${color}26`}]
  tile: {
    padding: spacing.sm + 4,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  // Full-width tinted outline button; set borderColor/backgroundColor inline
  // buttonOutline > [Icon, Text]
  buttonOutline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md - 2,
    borderRadius: radius.md,
    borderWidth: 1.5,
  },
});
