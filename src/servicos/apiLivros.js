const URL_API = 'https://gutendex.com/books/';

export async function buscarLivros({
  termoBusca = '',
  pagina = 1,
  idiomas = '',
} = {}) {
  const parametros = new URLSearchParams();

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
