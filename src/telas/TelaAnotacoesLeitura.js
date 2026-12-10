import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import {
  atualizarLeituraLivro,
  obterLivrosSalvos,
  removerLivro,
} from '../servicos/armazenamentoLocal';
import { formatarAutoresTexto } from '../utilitarios/formatarAutores';
import {
  obterCoresStatus,
  STATUS_LEITURA,
  STATUS_PADRAO,
} from '../utilitarios/statusLeitura';
import { usarTema } from '../contextos/TemaContexto';
import { espacos, fontes, raios } from '../utilitarios/tema';

// 4ª tela: lê, escreve e salva a anotação, o status e exclui da estante.
export default function TelaAnotacoesLeitura({ route, navigation }) {
  const { livro } = route.params;
  const { tema } = usarTema();
  const estilos = useMemo(() => criarEstilos(tema), [tema]);

  // Estados da anotação, do status e das ações da tela.
  const [anotacao, setAnotacao] = useState(livro.note ?? '');
  const [statusLeitura, setStatusLeitura] = useState(
    livro.statusLeitura ?? STATUS_PADRAO
  );
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [salvo, setSalvo] = useState(false);

  // Lê a anotação e o status atuais do AsyncStorage ao abrir a tela.
  useEffect(() => {
    let ativo = true;

    obterLivrosSalvos().then((livrosSalvos) => {
      if (!ativo) return;
      const salvoNaEstante = livrosSalvos.find((item) => item.id === livro.id);
      setAnotacao(salvoNaEstante?.note ?? livro.note ?? '');
      setStatusLeitura(
        salvoNaEstante?.statusLeitura ?? livro.statusLeitura ?? STATUS_PADRAO
      );
      setCarregando(false);
    });

    return () => {
      ativo = false;
    };
  }, [livro]);

  // Grava a anotação e o status permanentemente no AsyncStorage.
  async function salvarLeitura() {
    setSalvando(true);

    try {
      await atualizarLeituraLivro(livro.id, {
        anotacao: anotacao.trim(),
        statusLeitura,
      });
      setSalvo(true);
      setTimeout(() => setSalvo(false), 2000);
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível salvar a anotação.');
    } finally {
      setSalvando(false);
    }
  }

  // Confirma antes de excluir o livro da estante.
  function excluirLivro() {
    Alert.alert(
      'Excluir da estante',
      'O livro e a anotação serão removidos. Deseja continuar?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            await removerLivro(livro.id);
            navigation.goBack();
          },
        },
      ]
    );
  }

  return (
    <KeyboardAvoidingView
      style={estilos.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={estilos.conteudo}
        keyboardShouldPersistTaps="handled"
      >
        {/* Título e autores do livro */}
        <View style={estilos.cabecalho}>
          <Text style={estilos.titulo}>{livro.title}</Text>
          <Text style={estilos.autor}>{formatarAutoresTexto(livro)}</Text>
        </View>

        <Text style={estilos.rotulo}>Status de leitura</Text>

        {/* Seletor com os três status possíveis */}
        <View style={estilos.seletorStatus}>
          {STATUS_LEITURA.map((opcao) => {
            const selecionado = opcao.valor === statusLeitura;
            const coresStatus = obterCoresStatus(tema.modo, opcao.valor);

            return (
              <Pressable
                key={opcao.valor}
                onPress={() => setStatusLeitura(opcao.valor)}
                style={({ pressed }) => [
                  estilos.opcaoStatus,
                  {
                    backgroundColor: selecionado
                      ? coresStatus.fundo
                      : tema.superficie,
                    borderColor: selecionado
                      ? coresStatus.texto
                      : tema.borda,
                  },
                  pressed && estilos.pressionado,
                ]}
              >
                <Ionicons
                  name={opcao.icone}
                  size={16}
                  color={selecionado ? coresStatus.texto : tema.textoSuave}
                />
                <Text
                  style={[
                    estilos.textoOpcao,
                    {
                      color: selecionado
                        ? coresStatus.texto
                        : tema.textoSuave,
                    },
                  ]}
                >
                  {opcao.valor}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={estilos.rotulo}>Anotação / resumo pessoal</Text>

        {/* Campo de escrita da anotação */}
        {carregando ? (
          <View style={estilos.caixaCarregando}>
            <ActivityIndicator color={tema.destaque} />
          </View>
        ) : (
          <TextInput
            style={estilos.entradaAnotacao}
            placeholder="Escreva o que achou do livro, citações favoritas, resumo..."
            placeholderTextColor={tema.textoSuave}
            value={anotacao}
            onChangeText={setAnotacao}
            multiline
            textAlignVertical="top"
          />
        )}

        {/* Botão de salvar com feedback de sucesso */}
        <Pressable
          style={({ pressed }) => [
            estilos.botaoSalvar,
            pressed && estilos.pressionado,
            (salvando || carregando) && estilos.botaoDesativado,
          ]}
          onPress={salvarLeitura}
          disabled={salvando || carregando}
        >
          <Ionicons
            name={salvo ? 'checkmark-circle' : 'save-outline'}
            size={18}
            color="#fff"
          />
          <Text style={estilos.textoBotaoSalvar}>
            {salvando
              ? 'Salvando...'
              : salvo
                ? 'Anotação salva'
                : 'Salvar anotação'}
          </Text>
        </Pressable>

        {/* Botão de excluir o livro da estante */}
        <Pressable
          style={({ pressed }) => [
            estilos.botaoExcluir,
            pressed && estilos.pressionado,
          ]}
          onPress={excluirLivro}
        >
          <Ionicons name="trash-outline" size={18} color={tema.perigo} />
          <Text style={estilos.textoBotaoExcluir}>Excluir da estante</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// Estilos montados a cada troca de tema.
function criarEstilos(tema) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: tema.fundo },
    conteudo: { padding: espacos.lg, paddingBottom: espacos.xxl },
    cabecalho: { marginBottom: espacos.xl },
    titulo: {
      fontSize: fontes.titulo - 4,
      fontWeight: '700',
      color: tema.texto,
    },
    autor: {
      marginTop: espacos.xs,
      fontSize: fontes.legenda,
      color: tema.textoSuave,
    },
    rotulo: {
      fontSize: 12,
      fontWeight: '700',
      letterSpacing: 0.6,
      textTransform: 'uppercase',
      color: tema.textoSuave,
      marginBottom: espacos.sm,
    },
    seletorStatus: {
      flexDirection: 'row',
      gap: espacos.sm,
      marginBottom: espacos.xl,
    },
    opcaoStatus: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      paddingVertical: espacos.md,
      borderRadius: raios.md,
      borderWidth: 1,
    },
    textoOpcao: { fontSize: fontes.legenda, fontWeight: '600' },
    caixaCarregando: {
      height: 200,
      borderRadius: raios.md,
      backgroundColor: tema.superficie,
      alignItems: 'center',
      justifyContent: 'center',
    },
    entradaAnotacao: {
      minHeight: 200,
      padding: espacos.lg,
      borderRadius: raios.md,
      borderWidth: 1,
      borderColor: tema.borda,
      backgroundColor: tema.superficie,
      fontSize: fontes.corpo,
      lineHeight: 22,
      color: tema.texto,
    },
    botaoSalvar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: espacos.sm,
      marginTop: espacos.xl,
      paddingVertical: espacos.md + 2,
      borderRadius: raios.md,
      backgroundColor: tema.destaque,
    },
    textoBotaoSalvar: {
      color: '#fff',
      fontSize: fontes.corpo,
      fontWeight: '600',
    },
    botaoExcluir: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: espacos.sm,
      marginTop: espacos.md,
      paddingVertical: espacos.md + 2,
      borderRadius: raios.md,
      backgroundColor: tema.perigoSuave,
    },
    textoBotaoExcluir: {
      color: tema.perigo,
      fontSize: fontes.corpo,
      fontWeight: '600',
    },
    pressionado: { opacity: 0.85 },
    botaoDesativado: { opacity: 0.6 },
  });
}
