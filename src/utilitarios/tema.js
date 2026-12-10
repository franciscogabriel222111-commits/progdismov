import { Platform } from 'react-native';

// As cores ficam no TemaContexto; este arquivo guarda medidas fixas.
// Escala de espaçamentos para manter o ritmo visual.
export const espacos = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

// Raios de borda reutilizados nos cartões e botões.
export const raios = {
  sm: 8,
  md: 12,
  lg: 18,
  pill: 999,
};

// Sombra leve, adaptada para iOS e Android.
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

// Tamanhos de fonte base.
export const fontes = {
  titulo: 26,
  subtitulo: 18,
  corpo: 15,
  legenda: 13,
};
