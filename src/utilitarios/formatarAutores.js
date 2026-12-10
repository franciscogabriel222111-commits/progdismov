export function formatarAutores(livro) {
  const autores = livro?.authors ?? [];
  return autores.map((autor) => autor.name).filter(Boolean);
}

export function obterPrimeiroAutor(livro) {
  return formatarAutores(livro)[0] ?? 'Autor desconhecido';
}

export function formatarAutoresTexto(livro) {
  const autores = formatarAutores(livro);
  return autores.length > 0 ? autores.join(', ') : 'Autor desconhecido';
}
