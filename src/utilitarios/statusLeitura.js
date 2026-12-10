// Status possíveis de leitura de um livro salvo.
export const STATUS_PADRAO = 'Quero Ler';

export const STATUS_LEITURA = [
  { valor: 'Quero Ler', icone: 'bookmark-outline' },
  { valor: 'Lendo', icone: 'book-outline' },
  { valor: 'Lido', icone: 'checkmark-circle-outline' },
];

// Cores de cada selo na paleta clara e na escura.
const CORES_STATUS = {
  'Quero Ler': {
    claro: { fundo: '#EAF0FE', texto: '#2F6FED' },
    escuro: { fundo: '#1B2740', texto: '#8AB4FF' },
  },
  Lendo: {
    claro: { fundo: '#FFF3E0', texto: '#B26A00' },
    escuro: { fundo: '#3A2A12', texto: '#FFC46B' },
  },
  Lido: {
    claro: { fundo: '#E7F6EC', texto: '#1E7F45' },
    escuro: { fundo: '#16301F', texto: '#6FD79A' },
  },
};

// Devolve as cores do selo conforme o tema e o status informado.
export function obterCoresStatus(modo, status) {
  const grupo = CORES_STATUS[status] ?? CORES_STATUS[STATUS_PADRAO];
  return modo === 'escuro' ? grupo.escuro : grupo.claro;
}
