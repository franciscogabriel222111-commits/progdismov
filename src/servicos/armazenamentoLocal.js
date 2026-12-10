import AsyncStorage from '@react-native-async-storage/async-storage';

import { STATUS_PADRAO } from '../utilitarios/statusLeitura';

// Chave única usada para guardar a estante no AsyncStorage.
const CHAVE_ESTANTE = '@minhaestante:livrosSalvos';

// Garante anotação e status em livros antigos ou novos.
function normalizarLivro(livro) {
  return {
    ...livro,
    note: livro.note ?? '',
    statusLeitura: livro.statusLeitura ?? STATUS_PADRAO,
  };
}

// Grava a lista completa e devolve o resultado.
async function persistirLivros(livros) {
  await AsyncStorage.setItem(CHAVE_ESTANTE, JSON.stringify(livros));
  return livros;
}

// Lê todos os livros salvos na estante.
export async function obterLivrosSalvos() {
  try {
    const conteudo = await AsyncStorage.getItem(CHAVE_ESTANTE);
    const livros = conteudo ? JSON.parse(conteudo) : [];
    return Array.isArray(livros) ? livros.map(normalizarLivro) : [];
  } catch (erro) {
    console.warn('Erro ao ler os livros salvos:', erro);
    return [];
  }
}

// Salva ou remove o livro, comparando pelo id para evitar duplicidade.
export async function alternarSalvarLivro(livro) {
  const livrosSalvos = await obterLivrosSalvos();
  const jaSalvo = livrosSalvos.some((item) => item.id === livro.id);

  const atualizados = jaSalvo
    ? livrosSalvos.filter((item) => item.id !== livro.id)
    : [...livrosSalvos, normalizarLivro(livro)];

  return persistirLivros(atualizados);
}

// Atualiza a anotação e o status de leitura de um livro salvo.
export async function atualizarLeituraLivro(idLivro, dados) {
  const livrosSalvos = await obterLivrosSalvos();

  const atualizados = livrosSalvos.map((item) => {
    if (item.id !== idLivro) return item;

    return normalizarLivro({
      ...item,
      note: dados.anotacao ?? item.note,
      statusLeitura: dados.statusLeitura ?? item.statusLeitura,
    });
  });

  return persistirLivros(atualizados);
}

// Remove um livro da estante pelo id.
export async function removerLivro(idLivro) {
  const livrosSalvos = await obterLivrosSalvos();
  const atualizados = livrosSalvos.filter((item) => item.id !== idLivro);
  return persistirLivros(atualizados);
}
