import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ProvedorTema, usarTema } from './src/contextos/TemaContexto';
import NavegadorApp from './src/navegacao/NavegadorApp';

// Conteúdo interno: a barra de status acompanha o tema escolhido.
function ConteudoApp() {
  const { modoEscuro } = usarTema();

  return (
    <>
      <NavegadorApp />
      <StatusBar style={modoEscuro ? 'light' : 'dark'} />
    </>
  );
}

// Ponto de entrada do app: área segura, tema e navegação.
export default function App() {
  return (
    <SafeAreaProvider>
      <ProvedorTema>
        <ConteudoApp />
      </ProvedorTema>
    </SafeAreaProvider>
  );
}
