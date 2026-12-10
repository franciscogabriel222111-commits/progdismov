export function obterUrlCapa(livro) {
  return livro?.formats?.['image/jpeg'] ?? null;
}

export function rotuloIdioma(idioma) {
  return idioma ? idioma.toUpperCase() : '—';
}

export function formatarIdiomas(idiomas = []) {
  return idiomas.length > 0
    ? idiomas.map(rotuloIdioma).join(', ')
    : 'Não informado';
}
