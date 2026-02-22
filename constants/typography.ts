import { TextStyle } from 'react-native';
import { Colors } from './colors';

export const Typography: Record<string, TextStyle> = {
  h1: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.darkText,
    lineHeight: 36,
  },
  h2: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.darkText,
    lineHeight: 28,
  },
  body: {
    fontSize: 16,
    fontWeight: '400',
    color: Colors.darkText,
    lineHeight: 24,
  },
  caption: {
    fontSize: 13,
    fontWeight: '400',
    color: Colors.secondaryText,
    lineHeight: 18,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
  },
  button: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 24,
  },
};
