import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useMemo } from 'react';

import { usarTema } from '../contextos/TemaContexto';
import { espacos, fontes, raios } from '../utilitarios/tema';

// Mensagem de erro de rede com botão de nova tentativa.
export default function MensagemErro({
  mensagem = 'Ocorreu um erro. Tente novamente.',
  aoTentarNovamente,
}) {
  const { tema } = usarTema();
  const estilos = useMemo(() => criarEstilos(tema), [tema]);

  return (
    <View style={estilos.area}>
      <View style={estilos.icone}>
        <Ionicons name="cloud-offline-outline" size={30} color={tema.perigo} />
      </View>

      <Text style={estilos.texto}>{mensagem}</Text>

      {aoTentarNovamente ? (
        <Pressable
          style={({ pressed }) => [estilos.botao, pressed && estilos.pressionado]}
          onPress={aoTentarNovamente}
        >
          <Ionicons name="refresh" size={16} color="#fff" />
          <Text style={estilos.botaoTexto}>Tentar novamente</Text>
        </Pressable>
      ) : null}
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
    icone: {
      width: 64,
      height: 64,
      borderRadius: raios.pill,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: tema.perigoSuave,
    },
    texto: {
      marginTop: espacos.md,
      fontSize: fontes.corpo - 1,
      lineHeight: 21,
      color: tema.texto,
      textAlign: 'center',
    },
    botao: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: espacos.sm,
      marginTop: espacos.xl,
      paddingHorizontal: espacos.xl,
      paddingVertical: espacos.md,
      borderRadius: raios.pill,
      backgroundColor: tema.destaque,
    },
    pressionado: { opacity: 0.85 },
    botaoTexto: {
      color: '#fff',
      fontWeight: '600',
      fontSize: fontes.corpo - 1,
    },
  });
}
