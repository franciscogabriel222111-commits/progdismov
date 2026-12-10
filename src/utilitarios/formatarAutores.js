// Retorna a lista de nomes de autores do livro da API.
export function formatarAutores(livro) {
  const autores = livro?.authors ?? [];
  return autores.map((autor) => autor.name).filter(Boolean);
}

// Retorna o nome do primeiro autor ou um texto padrão.
export function obterPrimeiroAutor(livro) {
  return formatarAutores(livro)[0] ?? 'Autor desconhecido';
}

// Junta todos os autores em uma única linha de texto.
export function formatarAutoresTexto(livro) {
  const autores = formatarAutores(livro);
  return autores.length > 0 ? autores.join(', ') : 'Autor desconhecido';
}
