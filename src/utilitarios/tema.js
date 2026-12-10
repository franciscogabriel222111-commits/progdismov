import { Platform } from 'react-native';


export const espacos = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};


export const raios = {
  sm: 8,
  md: 12,
  lg: 18,
  pill: 999,
};


export const sombraCartao = Platform.select({
  ios: {
    shadowColor: '#0B1B3A',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  android: { elevation: 2 },
  default: {},
});


export const fontes = {
  titulo: 26,
  subtitulo: 18,
  corpo: 15,
  legenda: 13,
};
