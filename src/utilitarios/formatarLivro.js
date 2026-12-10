// Lê a capa JPEG do objeto formats da API.
export function obterUrlCapa(livro) {
  return livro?.formats?.['image/jpeg'] ?? null;
}

// Mostra o código do idioma em maiúsculas (pt, en...).
export function rotuloIdioma(idioma) {
  return idioma ? idioma.toUpperCase() : '—';
}

// Junta a lista de idiomas do livro em um texto legível.
export function formatarIdiomas(idiomas = []) {
  return idiomas.length > 0
    ? idiomas.map(rotuloIdioma).join(', ')
    : 'Não informado';
}
