import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Chave usada para lembrar o tema escolhido pelo usuário.
const CHAVE_TEMA = '@MinhaEstante:tema';

// Paleta clara: fundo branco e textos escuros.
export const temaClaro = {
  modo: 'claro',
  fundo: '#FFFFFF',
  cartao: '#FFFFFF',
  superficie: '#F5F7FB',
  texto: '#14161A',
  textoSuave: '#6E7480',
  borda: '#E6E8EE',
  destaque: '#2F6FED',
  destaqueSuave: '#EAF0FE',
  perigo: '#C2352B',
  perigoSuave: '#FCEDEC',
};

// Paleta escura: fundo quase preto e textos claros.
export const temaEscuro = {
  modo: 'escuro',
  fundo: '#101317',
  cartao: '#171B21',
  superficie: '#1C222B',
  texto: '#F2F4F8',
  textoSuave: '#9AA3B2',
  borda: '#2A313C',
  destaque: '#6C9BFF',
  destaqueSuave: '#1B2740',
  perigo: '#FF7A70',
  perigoSuave: '#33201F',
};

const TemaContexto = createContext(null);

// Provedor que lê o tema salvo e entrega o tema atual para o app inteiro.
export function ProvedorTema({ children }) {
  const [modoEscuro, setModoEscuro] = useState(false);

  // Carrega a preferência salva ao abrir o aplicativo.
  useEffect(() => {
    let ativo = true;

    AsyncStorage.getItem(CHAVE_TEMA)
      .then((valor) => {
        if (ativo) setModoEscuro(valor === 'escuro');
      })
      .catch((erro) => {
        console.warn('Erro ao ler o tema salvo:', erro);
      });

    return () => {
      ativo = false;
    };
  }, []);

  // Alterna o tema e grava a escolha no AsyncStorage.
  async function alternarTema() {
    const novoModoEscuro = !modoEscuro;
    setModoEscuro(novoModoEscuro);

    try {
      await AsyncStorage.setItem(CHAVE_TEMA, novoModoEscuro ? 'escuro' : 'claro');
    } catch (erro) {
      console.warn('Erro ao salvar o tema:', erro);
    }
  }

  const valor = useMemo(
    () => ({
      tema: modoEscuro ? temaEscuro : temaClaro,
      modoEscuro,
      alternarTema,
    }),
    [modoEscuro]
  );

  return (
    <TemaContexto.Provider value={valor}>{children}</TemaContexto.Provider>
  );
}

// Atalho para qualquer tela ou componente ler o tema atual.
export function usarTema() {
  const contexto = useContext(TemaContexto);

  if (!contexto) {
    throw new Error('usarTema precisa estar dentro de ProvedorTema.');
  }

  return contexto;
}
