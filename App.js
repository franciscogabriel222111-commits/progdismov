import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ProvedorTema, usarTema } from './src/contextos/TemaContexto';
import NavegadorApp from './src/navegacao/NavegadorApp';

function ConteudoApp() {
  const { modoEscuro } = usarTema();

  return (
    <>
      <NavegadorApp />
      <StatusBar style={modoEscuro ? 'light' : 'dark'} />
    </>
  );
}


export default function App() {
  return (
    <SafeAreaProvider>
      <ProvedorTema>
        <ConteudoApp />
      </ProvedorTema>
    </SafeAreaProvider>
  );
}
