import { useCallback, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import CartaoLivro from '../componentes/CartaoLivro';
import { obterLivrosSalvos } from '../servicos/armazenamentoLocal';
import { usarTema } from '../contextos/TemaContexto';
import { espacos, fontes, raios } from '../utilitarios/tema';

// Aba 2: mostra os livros salvos e abre as anotações.
export default function TelaMinhaEstante({ navigation }) {
  const { tema } = usarTema();
  const estilos = useMemo(() => criarEstilos(tema), [tema]);

  const [livros, setLivros] = useState([]);

  // Recarrega a estante sempre que a aba ganha foco.
  useFocusEffect(
    useCallback(() => {
      let ativo = true;

      obterLivrosSalvos().then((livrosSalvos) => {
        if (ativo) setLivros(livrosSalvos);
      });

      return () => {
        ativo = false;
      };
    }, [])
  );

  // Abre a tela de anotações do livro escolhido.
  function abrirAnotacoes(livro) {
    navigation.navigate('AnotacoesLeitura', { livro });
  }

  const totalLivros =
    livros.length === 1 ? '1 livro salvo' : `${livros.length} livros salvos`;

  return (
    <View style={estilos.container}>
      {/* Resumo abaixo do cabeçalho de navegação */}
      <Text style={estilos.subtitulo}>
        {livros.length === 0
          ? 'Suas leituras ficam guardadas aqui'
          : totalLivros}
      </Text>

      {/* Lista de livros salvos ou estado vazio */}
      <FlatList
        data={livros}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <CartaoLivro
            livro={item}
            aoPressionar={() => abrirAnotacoes(item)}
            mostrarStatus
            mostrarAnotacao
          />
        )}
        contentContainerStyle={[
          estilos.lista,
          livros.length === 0 && estilos.listaVazia,
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={estilos.areaVazia}>
            <View style={estilos.iconeVazio}>
              <Ionicons name="library-outline" size={34} color={tema.destaque} />
            </View>
            <Text style={estilos.tituloVazio}>Sua estante está vazia</Text>
            <Text style={estilos.textoVazio}>
              Nenhum livro por aqui ainda. Explore a aba Explorar e toque em
              "Salvar na Estante" para guardar suas leituras.
            </Text>
            <Pressable
              style={({ pressed }) => [
                estilos.botaoVazio,
                pressed && estilos.pressionado,
              ]}
              onPress={() => navigation.navigate('Explorar')}
            >
              <Text style={estilos.textoBotaoVazio}>Explorar livros</Text>
            </Pressable>
          </View>
        }
      />
    </View>
  );
}

// Estilos montados a cada troca de tema.
function criarEstilos(tema) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: tema.fundo },
    subtitulo: {
      paddingHorizontal: espacos.lg,
      marginTop: espacos.sm,
      marginBottom: espacos.md,
      fontSize: fontes.legenda,
      color: tema.textoSuave,
    },
    lista: {
      paddingHorizontal: espacos.lg,
      paddingBottom: espacos.xxl,
      gap: espacos.md,
    },
    listaVazia: { flexGrow: 1, justifyContent: 'center' },
    areaVazia: { alignItems: 'center', paddingHorizontal: espacos.xl },
    iconeVazio: {
      width: 72,
      height: 72,
      borderRadius: raios.pill,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: tema.destaqueSuave,
    },
    tituloVazio: {
      marginTop: espacos.lg,
      fontSize: fontes.subtitulo,
      fontWeight: '700',
      color: tema.texto,
      textAlign: 'center',
    },
    textoVazio: {
      marginTop: espacos.sm,
      fontSize: fontes.corpo - 1,
      lineHeight: 21,
      color: tema.textoSuave,
      textAlign: 'center',
    },
    botaoVazio: {
      marginTop: espacos.xl,
      paddingHorizontal: espacos.xl,
      paddingVertical: espacos.md,
      borderRadius: raios.pill,
      backgroundColor: tema.destaque,
    },
    pressionado: { opacity: 0.85 },
    textoBotaoVazio: {
      color: '#fff',
      fontWeight: '600',
      fontSize: fontes.corpo,
    },
  });
}
