import { Ionicons } from '@expo/vector-icons';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Pressable, StyleSheet } from 'react-native';
import { useMemo } from 'react';

import TelaExplorar from '../telas/TelaExplorar';
import TelaMinhaEstante from '../telas/TelaMinhaEstante';
import TelaDetalhes from '../telas/TelaDetalhes';
import TelaAnotacoesLeitura from '../telas/TelaAnotacoesLeitura';
import { usarTema } from '../contextos/TemaContexto';
import { espacos } from '../utilitarios/tema';

const Abas = createBottomTabNavigator();
const Pilha = createNativeStackNavigator();

// Botão de sol/lua que alterna o tema em todas as telas.
function BotaoTema() {
  const { tema, modoEscuro, alternarTema } = usarTema();

  return (
    <Pressable
      onPress={alternarTema}
      hitSlop={10}
      style={({ pressed }) => [estilos.botaoTema, pressed && estilos.pressionado]}
      accessibilityLabel={modoEscuro ? 'Ativar tema claro' : 'Ativar tema escuro'}
    >
      <Ionicons
        name={modoEscuro ? 'sunny-outline' : 'moon-outline'}
        size={20}
        color={tema.destaque}
      />
    </Pressable>
  );
}

// Abas principais: Explorar e Minha Estante.
function NavegadorAbas() {
  const { tema } = usarTema();

  return (
    <Abas.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: tema.fundo },
        headerTintColor: tema.destaque,
        headerTitleStyle: { color: tema.texto, fontWeight: '600' },
        headerShadowVisible: false,
        headerRight: () => <BotaoTema />,
        tabBarActiveTintColor: tema.destaque,
        tabBarInactiveTintColor: tema.textoSuave,
        tabBarStyle: {
          borderTopColor: tema.borda,
          backgroundColor: tema.fundo,
          height: 62,
          paddingTop: 6,
          paddingBottom: 8,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
      }}
    >
      <Abas.Screen
        name="Explorar"
        component={TelaExplorar}
        options={{
          title: 'Explorar',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search" color={color} size={size} />
          ),
        }}
      />
      <Abas.Screen
        name="MinhaEstante"
        component={TelaMinhaEstante}
        options={{
          title: 'Minha Estante',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="bookmarks" color={color} size={size} />
          ),
        }}
      />
    </Abas.Navigator>
  );
}

// Stack que envolve as abas e as telas de detalhes e anotações.
export default function NavegadorApp() {
  const { tema, modoEscuro } = usarTema();

  // Tema do React Navigation montado a partir da paleta atual.
  const temaNavegacao = useMemo(() => {
    const base = modoEscuro ? DarkTheme : DefaultTheme;

    return {
      ...base,
      colors: {
        ...base.colors,
        primary: tema.destaque,
        background: tema.fundo,
        card: tema.fundo,
        text: tema.texto,
        border: tema.borda,
        notification: tema.destaque,
      },
    };
  }, [tema, modoEscuro]);

  return (
    <NavigationContainer theme={temaNavegacao}>
      <Pilha.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: tema.fundo },
          headerTintColor: tema.destaque,
          headerTitleStyle: { color: tema.texto, fontWeight: '600' },
          headerShadowVisible: false,
          headerRight: () => <BotaoTema />,
          contentStyle: { backgroundColor: tema.fundo },
        }}
      >
        <Pilha.Screen
          name="Principal"
          component={NavegadorAbas}
          options={{ headerShown: false }}
        />
        <Pilha.Screen
          name="Detalhes"
          component={TelaDetalhes}
          options={{ title: 'Detalhes do livro' }}
        />
        <Pilha.Screen
          name="AnotacoesLeitura"
          component={TelaAnotacoesLeitura}
          options={{ title: 'Anotações de leitura', presentation: 'modal' }}
        />
      </Pilha.Navigator>
    </NavigationContainer>
  );
}

const estilos = StyleSheet.create({
  botaoTema: { marginRight: espacos.lg, padding: 2 },
  pressionado: { opacity: 0.6 },
});
