import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import CartaoLivro from '../componentes/CartaoLivro';
import Carregando from '../componentes/Carregando';
import MensagemErro from '../componentes/MensagemErro';
import { buscarLivros } from '../servicos/apiLivros';
import { usarTema } from '../contextos/TemaContexto';
import { espacos, fontes, raios } from '../utilitarios/tema';


export default function TelaExplorar({ navigation }) {
  const { tema } = usarTema();
  const estilos = useMemo(() => criarEstilos(tema), [tema]);

  const [livros, setLivros] = useState([]);
  const [busca, setBusca] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);


  const carregarLivros = useCallback(async () => {
    setCarregando(true);
    setErro(null);

    try {
      const resultados = await buscarLivros({ pagina: 1 });
      setLivros(resultados);
    } catch (falha) {
      setErro('Não foi possível carregar os livros. Verifique sua conexão.');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregarLivros();
  }, [carregarLivros]);

 
  const termo = busca.trim().toLowerCase();
  const livrosFiltrados = termo
    ? livros.filter((livro) => livro.title?.toLowerCase().includes(termo))
    : livros;

 
  function abrirDetalhes(livro) {
    navigation.navigate('Detalhes', { livro });
  }

  return (
    <View style={estilos.container}>
      {/* Subtítulo abaixo do cabeçalho de navegação */}
      <Text style={estilos.subtitulo}>Descubra livros gratuitos do acervo</Text>

      {/* Campo de busca por título */}
      <View style={estilos.campoBusca}>
        <Ionicons name="search" size={18} color={tema.textoSuave} />
        <TextInput
          style={estilos.entradaBusca}
          placeholder="Buscar por título"
          placeholderTextColor={tema.textoSuave}
          value={busca}
          onChangeText={setBusca}
          autoCorrect={false}
          returnKeyType="search"
        />
        {busca.length > 0 ? (
          <Pressable onPress={() => setBusca('')} hitSlop={8}>
            <Ionicons name="close-circle" size={18} color={tema.textoSuave} />
          </Pressable>
        ) : null}
      </View>

      {/* Conteúdo: carregando, erro ou lista */}
      {carregando ? (
        <Carregando />
      ) : erro ? (
        <MensagemErro mensagem={erro} aoTentarNovamente={carregarLivros} />
      ) : (
        <FlatList
          data={livrosFiltrados}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <CartaoLivro
              livro={item}
              aoPressionar={() => abrirDetalhes(item)}
              mostrarDownloads
            />
          )}
          contentContainerStyle={[
            estilos.lista,
            livrosFiltrados.length === 0 && estilos.listaVazia,
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <Text style={estilos.textoVazio}>Nenhum livro encontrado.</Text>
          }
        />
      )}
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
    campoBusca: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: espacos.sm,
      marginHorizontal: espacos.lg,
      marginBottom: espacos.md,
      paddingHorizontal: espacos.lg,
      height: 46,
      borderRadius: raios.pill,
      backgroundColor: tema.superficie,
      borderWidth: 1,
      borderColor: tema.borda,
    },
    entradaBusca: {
      flex: 1,
      fontSize: fontes.corpo,
      color: tema.texto,
      paddingVertical: 0,
    },
    lista: {
      paddingHorizontal: espacos.lg,
      paddingBottom: espacos.xxl,
      gap: espacos.md,
    },
    listaVazia: { flexGrow: 1, justifyContent: 'center' },
    textoVazio: {
      fontSize: fontes.corpo - 1,
      color: tema.textoSuave,
      textAlign: 'center',
    },
  });
}
