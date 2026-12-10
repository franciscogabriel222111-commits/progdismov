import { useCallback, useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import {
  alternarSalvarLivro,
  obterLivrosSalvos,
} from '../servicos/armazenamentoLocal';
import { formatarAutores } from '../utilitarios/formatarAutores';
import { formatarIdiomas, obterUrlCapa } from '../utilitarios/formatarLivro';
import { usarTema } from '../contextos/TemaContexto';
import { espacos, fontes, raios, sombraCartao } from '../utilitarios/tema';

// Tela de detalhes do livro, aberta pelo Stack.
export default function TelaDetalhes({ route }) {
  const { livro } = route.params;
  const { tema } = usarTema();
  const estilos = useMemo(() => criarEstilos(tema), [tema]);

  const [estaSalvo, setEstaSalvo] = useState(false);

  // Deixa a capa proporcional à largura da tela.
  const { width } = useWindowDimensions();
  const larguraCapa = Math.min(width * 0.45, 210);
  const alturaCapa = larguraCapa * 1.45;

  // Confere se o livro já está na estante sempre que a tela ganha foco.
  useFocusEffect(
    useCallback(() => {
      let ativo = true;

      obterLivrosSalvos().then((livrosSalvos) => {
        if (ativo) {
          setEstaSalvo(livrosSalvos.some((item) => item.id === livro.id));
        }
      });

      return () => {
        ativo = false;
      };
    }, [livro.id])
  );

  // Salva ou remove o livro da estante.
  async function aoAlternarSalvar() {
    const atualizados = await alternarSalvarLivro(livro);
    setEstaSalvo(atualizados.some((item) => item.id === livro.id));
  }

  const capa = obterUrlCapa(livro);
  const autores = formatarAutores(livro);
  const idiomas = livro.languages ?? [];

  return (
    <ScrollView
      style={estilos.container}
      contentContainerStyle={estilos.conteudo}
      showsVerticalScrollIndicator={false}
    >
      {/* Capa em destaque */}
      <View style={estilos.areaCapa}>
        {capa ? (
          <Image
            source={{ uri: capa }}
            style={[estilos.capa, { width: larguraCapa, height: alturaCapa }]}
          />
        ) : (
          <View
            style={[
              estilos.capa,
              estilos.capaVazia,
              { width: larguraCapa, height: alturaCapa },
            ]}
          >
            <Ionicons name="book-outline" size={28} color={tema.textoSuave} />
            <Text style={estilos.textoCapaVazia}>Sem capa</Text>
          </View>
        )}
      </View>

      <Text style={estilos.titulo}>{livro.title}</Text>

      {/* Números rápidos do livro */}
      <View style={estilos.linhaNumeros}>
        <View style={estilos.numero}>
          <Text style={estilos.valorNumero}>{livro.download_count ?? 0}</Text>
          <Text style={estilos.rotuloNumero}>downloads</Text>
        </View>
        <View style={estilos.numero}>
          <Text style={estilos.valorNumero}>{idiomas.length}</Text>
          <Text style={estilos.rotuloNumero}>
            {idiomas.length === 1 ? 'idioma' : 'idiomas'}
          </Text>
        </View>
        <View style={estilos.numero}>
          <Text style={estilos.valorNumero}>{autores.length}</Text>
          <Text style={estilos.rotuloNumero}>
            {autores.length === 1 ? 'autor' : 'autores'}
          </Text>
        </View>
      </View>

      {/* Lista completa de autores */}
      <View style={estilos.secao}>
        <Text style={estilos.rotuloSecao}>Autores</Text>
        {autores.length > 0 ? (
          autores.map((nome) => (
            <Text key={nome} style={estilos.textoCorpo}>
              {nome}
            </Text>
          ))
        ) : (
          <Text style={estilos.textoCorpo}>Autor desconhecido</Text>
        )}
      </View>

      {/* Idiomas do livro */}
      <View style={estilos.secao}>
        <Text style={estilos.rotuloSecao}>Idiomas</Text>
        <Text style={estilos.textoCorpo}>{formatarIdiomas(idiomas)}</Text>
      </View>

      {/* Botão que muda conforme o livro está salvo ou não */}
      <Pressable
        style={({ pressed }) => [
          estilos.botaoSalvar,
          estaSalvo && estilos.botaoRemover,
          pressed && estilos.pressionado,
        ]}
        onPress={aoAlternarSalvar}
      >
        <Ionicons
          name={estaSalvo ? 'trash-outline' : 'bookmark-outline'}
          size={18}
          color="#fff"
        />
        <Text style={estilos.textoBotaoSalvar}>
          {estaSalvo ? 'Remover da Estante' : 'Salvar na Estante'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

// Estilos montados a cada troca de tema.
function criarEstilos(tema) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: tema.fundo },
    conteudo: { padding: espacos.lg, paddingBottom: espacos.xxl },
    areaCapa: { alignItems: 'center', paddingVertical: espacos.md },
    capa: {
      borderRadius: raios.md,
      backgroundColor: tema.superficie,
      ...sombraCartao,
    },
    capaVazia: { alignItems: 'center', justifyContent: 'center', gap: 6 },
    textoCapaVazia: { fontSize: 12, color: tema.textoSuave },
    titulo: {
      marginTop: espacos.lg,
      fontSize: fontes.titulo - 4,
      fontWeight: '700',
      lineHeight: 30,
      color: tema.texto,
      textAlign: 'center',
    },
    linhaNumeros: {
      flexDirection: 'row',
      marginTop: espacos.xl,
      borderRadius: raios.lg,
      backgroundColor: tema.superficie,
      paddingVertical: espacos.md,
    },
    numero: { flex: 1, alignItems: 'center' },
    valorNumero: {
      fontSize: fontes.subtitulo,
      fontWeight: '700',
      color: tema.texto,
    },
    rotuloNumero: {
      marginTop: 2,
      fontSize: 11,
      color: tema.textoSuave,
      textTransform: 'uppercase',
      letterSpacing: 0.4,
    },
    secao: { marginTop: espacos.xl },
    rotuloSecao: {
      marginBottom: espacos.xs,
      fontSize: 12,
      fontWeight: '700',
      letterSpacing: 0.6,
      textTransform: 'uppercase',
      color: tema.textoSuave,
    },
    textoCorpo: {
      fontSize: fontes.corpo,
      lineHeight: 22,
      color: tema.texto,
    },
    botaoSalvar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: espacos.sm,
      marginTop: espacos.xxl,
      paddingVertical: espacos.md + 2,
      borderRadius: raios.pill,
      backgroundColor: tema.destaque,
    },
    botaoRemover: { backgroundColor: tema.perigo },
    pressionado: { opacity: 0.85 },
    textoBotaoSalvar: {
      color: '#fff',
      fontSize: fontes.corpo,
      fontWeight: '600',
    },
  });
}
