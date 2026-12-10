import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useMemo } from 'react';

import { obterPrimeiroAutor } from '../utilitarios/formatarAutores';
import { obterUrlCapa } from '../utilitarios/formatarLivro';
import { obterCoresStatus, STATUS_PADRAO } from '../utilitarios/statusLeitura';
import { usarTema } from '../contextos/TemaContexto';
import { espacos, fontes, raios, sombraCartao } from '../utilitarios/tema';

// Cartão de livro usado nas listas de exploração e da estante.
export default function CartaoLivro({
  livro,
  aoPressionar,
  mostrarDownloads = false,
  mostrarAnotacao = false,
  mostrarStatus = false,
}) {
  const { tema } = usarTema();
  const estilos = useMemo(() => criarEstilos(tema), [tema]);

  const capa = obterUrlCapa(livro);
  const status = livro.statusLeitura ?? STATUS_PADRAO;
  const coresStatus = obterCoresStatus(tema.modo, status);

  return (
    <Pressable
      style={({ pressed }) => [estilos.cartao, pressed && estilos.pressionado]}
      onPress={aoPressionar}
    >
      {/* Capa do livro ou ícone quando não existe imagem */}
      {capa ? (
        <Image source={{ uri: capa }} style={estilos.capa} />
      ) : (
        <View style={[estilos.capa, estilos.capaVazia]}>
          <Ionicons name="book-outline" size={22} color={tema.textoSuave} />
        </View>
      )}

      <View style={estilos.informacoes}>
        <Text style={estilos.titulo} numberOfLines={2}>
          {livro.title}
        </Text>
        <Text style={estilos.autor} numberOfLines={1}>
          {obterPrimeiroAutor(livro)}
        </Text>

        {/* Dados opcionais conforme a tela que usa o cartão */}
        {mostrarDownloads && livro.download_count ? (
          <Text style={estilos.meta}>{livro.download_count} downloads</Text>
        ) : null}

        <View style={estilos.linhaSelos}>
          {mostrarStatus ? (
            <View
              style={[
                estilos.selo,
                { backgroundColor: coresStatus.fundo },
              ]}
            >
              <Text style={[estilos.seloTexto, { color: coresStatus.texto }]}>
                {status}
              </Text>
            </View>
          ) : null}

          {mostrarAnotacao && livro.note ? (
            <View style={estilos.seloAnotacao}>
              <Ionicons name="create-outline" size={12} color={tema.destaque} />
              <Text style={estilos.seloTexto}>Com anotação</Text>
            </View>
          ) : null}
        </View>
      </View>

      <Ionicons name="chevron-forward" size={20} color={tema.borda} />
    </Pressable>
  );
}

// Estilos montados a cada troca de tema.
function criarEstilos(tema) {
  return StyleSheet.create({
    cartao: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: espacos.md,
      borderRadius: raios.lg,
      backgroundColor: tema.cartao,
      borderWidth: 1,
      borderColor: tema.borda,
      ...sombraCartao,
    },
    pressionado: { opacity: 0.9 },
    capa: {
      width: 62,
      height: 92,
      borderRadius: raios.sm,
      backgroundColor: tema.superficie,
    },
    capaVazia: { alignItems: 'center', justifyContent: 'center' },
    informacoes: { flex: 1, marginLeft: espacos.md },
    titulo: {
      fontSize: fontes.subtitulo - 1,
      fontWeight: '600',
      color: tema.texto,
    },
    autor: {
      marginTop: espacos.xs,
      fontSize: fontes.legenda,
      color: tema.textoSuave,
    },
    meta: {
      marginTop: espacos.xs,
      fontSize: 11,
      fontWeight: '600',
      color: tema.destaque,
    },
    linhaSelos: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: espacos.sm,
      marginTop: espacos.sm,
    },
    selo: {
      alignSelf: 'flex-start',
      paddingHorizontal: espacos.sm,
      paddingVertical: 3,
      borderRadius: raios.pill,
    },
    seloAnotacao: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      gap: 4,
      paddingHorizontal: espacos.sm,
      paddingVertical: 3,
      borderRadius: raios.pill,
      backgroundColor: tema.destaqueSuave,
    },
    seloTexto: { fontSize: 11, fontWeight: '600', color: tema.destaque },
  });
}
