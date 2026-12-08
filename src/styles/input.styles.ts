import { StyleSheet } from 'react-native';
import { colors, spacing, radius } from './theme';

// All text-input related styles live here
export const inputStyles = StyleSheet.create({
  input: {
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: 16,
    color: colors.text,
    backgroundColor: colors.inputBackground,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  charCount: {
    alignSelf: 'flex-end',
    marginTop: spacing.xs,
    fontSize: 12,
    color: colors.textMuted,
  },
  charCountLimit: {
    color: colors.danger,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 14,
    backgroundColor: colors.inputBackground,
  },
  // Search bar inside a form panel (under a fieldHeader, above a grid)
  // [searchBar, searchBarInField]
  searchBarInField: {
    marginTop: 0,
    marginBottom: spacing.md,
  },
  searchInput: {
    flex: 1,
    paddingVertical: spacing.sm,
    fontSize: 16,
    color: colors.text,
  },
});
