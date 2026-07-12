import { StyleSheet, Platform } from 'react-native';

export const theme = {
  colors: {
    bg: "#f5f6f8", 
    surface: "#ffffff", 
    border: "#e2e5ea", 
    borderMid: "#c8cdd5",
    text: "#1c1f26", 
    textMid: "#4a5060", 
    textSoft: "#8a93a2",
    accent: "#b86b0a", 
    accentLight: "#fff7ed", 
    accentBold: "#f5a623",
    primary: "#2563eb", 
    primaryBg: "#eff6ff", 
    primaryBorder: "#bfdbfe",
    red: "#ef4444",
  },
  typography: {
    fontFamily: Platform.select({
      ios: 'System',
      android: 'Roboto',
      default: 'Segoe UI, Helvetica Neue, Arial, sans-serif'
    })
  }
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.bg,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderWidth: 1,
    padding: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  // Responsive grids based on legacy MOBILE_CSS
  responsiveGrid: {
    flexDirection: Platform.select({ web: 'row', default: 'column' }),
    flexWrap: 'wrap',
  },
});
