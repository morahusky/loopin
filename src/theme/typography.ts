import { TextStyle } from 'react-native';

export const typography = {
  logo: {
    fontFamily: 'DMSans_300Light_Italic',
    fontSize: 32,
  } as TextStyle,
  title: {
    fontFamily: 'DMSans_600SemiBold',
    fontSize: 20,
  } as TextStyle,
  subtitle: {
    fontFamily: 'DMSans_600SemiBold',
    fontSize: 16,
  } as TextStyle,
  body: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 14,
  } as TextStyle,
  small: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
  } as TextStyle,
  price: {
    fontFamily: 'DMSans_600SemiBold',
    fontSize: 18,
  } as TextStyle,
} as const;
