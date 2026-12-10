import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useMemo } from 'react';

import { usarTema } from '../contextos/TemaContexto';
import { espacos, fontes } from '../utilitarios/tema';

// Indicador de carregamento com texto opcional.
export default function Carregando({ texto = 'Carregando livros...' }) {
  const { tema } = usarTema();
  const estilos = useMemo(() => criarEstilos(tema), [tema]);

  return (
    <View style={estilos.area}>
      <ActivityIndicator size="large" color={tema.destaque} />
      <Text style={estilos.texto}>{texto}</Text>
    </View>
  );
}

// Estilos montados a cada troca de tema.
function criarEstilos(tema) {
  return StyleSheet.create({
    area: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: espacos.xl,
    },
    texto: {
      marginTop: espacos.sm,
      fontSize: fontes.corpo - 1,
      color: tema.textoSuave,
      textAlign: 'center',
    },
  });
}
