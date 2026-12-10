// URL base da API pública Gutendex.
const URL_API = 'https://gutendex.com/books/';

// Busca livros e devolve apenas o array results da resposta.
export async function buscarLivros({
  termoBusca = '',
  pagina = 1,
  idiomas = '',
} = {}) {
  const parametros = new URLSearchParams();

  // As chaves da query são as esperadas pela API (search, page, languages).
  if (termoBusca) parametros.append('search', termoBusca);
  if (pagina) parametros.append('page', String(pagina));
  if (idiomas) parametros.append('languages', idiomas);

  const consulta = parametros.toString();
  const url = consulta ? `${URL_API}?${consulta}` : URL_API;

  const resposta = await fetch(url);

  if (!resposta.ok) {
    throw new Error(`Erro ao buscar livros: ${resposta.status}`);
  }

  const dados = await resposta.json();

  return dados.results ?? [];
}
