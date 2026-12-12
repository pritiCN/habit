import { StyleSheet } from 'react-native';
import { colors, spacing } from './theme';

export const headerStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
    backgroundColor: '#eef8f2',
    overflow: 'hidden',
  },

  // Background hills
  hillBack: {
    position: 'absolute',
    width: 420,
    height: 200,
    borderRadius: 210,
    backgroundColor: '#e1f3e8',
    bottom: -150,
    left: -60,
  },
  hillFront: {
    position: 'absolute',
    width: 360,
    height: 180,
    borderRadius: 180,
    backgroundColor: '#d3ecdc',
    bottom: -140,
    right: -80,
  },
  sproutDecor: {
    position: 'absolute',
    right: 90,
    bottom: 6,
  },

  // Avatar
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#d6f0de',
    borderWidth: 3,
    borderColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  // Greeting text
  textBlock: {
    flex: 1,
    marginLeft: spacing.md,
  },
  greeting: {
    fontSize: 16,
    color: colors.text,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 2,
  },

  // Bell button
  bellButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  bellDot: {
    position: 'absolute',
    top: 10,
    right: 12,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.danger,
    borderWidth: 2,
    borderColor: colors.surface,
  },
  menuButton: {
    marginLeft: spacing.sm,
  },
});
