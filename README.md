# 📚 Minha Estante — Catálogo de Livros

Aplicativo móvel desenvolvido em **React Native (JavaScript)** com **Expo** para a disciplina de **Programação para Dispositivos Móveis** (ADS 4 – IFPI Campus Picos).

O aplicativo permite explorar livros de domínio público através da API REST **Gutendex**, visualizar detalhes completos, salvar títulos localmente para leitura offline, gerenciar status de leitura e registrar anotações pessoais com suporte a tema Claro/Escuro persistente.

---

## ✨ Funcionalidades

- **Explorar Catálogo:** Listagem de livros consumidos da API pública [Gutendex](https://gutendex.com/books/) com busca dinâmica por título, indicador de carregamento e tratamento de erro de rede com opção de tentar novamente.
- **Detalhes do Livro:** Exibição da capa em destaque, título, lista completa de autores, idiomas disponíveis, contagem de downloads e botão para adicionar ou remover o livro da estante sem duplicidade.
- **Minha Estante (Offline):** Persistência local utilizando `AsyncStorage`, exibindo os livros salvos, selo visual de status de leitura e aviso amigável quando a estante estiver vazia.
- **Anotações e Status de Leitura:** Tela dedicada para registrar resumos/notas pessoais permanentes, definir o progresso de leitura (`Quero Ler`, `Lendo` ou `Lido`) e excluir livros da estante.
- **Tema Claro / Escuro Persistente:** Alternância global de tema via Context API com preferência salva no dispositivo.

---

## 🏗️ Arquitetura e Estrutura de Pastas

O projeto foi estruturado de forma modular para separar responsabilidades entre interface, navegação, contexto global e acesso a dados:

```text
MinhaEstante/
├── App.js                         # Ponto de entrada que inicializa o ProvedorTema e NavegadorApp
└── src/
    ├── componentes/               # Componentes visuais reutilizáveis
    │   └── CartaoLivro.js         # Cartão padronizado para listas (Explorar e Minha Estante)
    ├── contextos/                 # Gerenciamento de estado global
    │   └── TemaContexto.js        # Provedor de Tema Claro/Escuro com persistência no AsyncStorage
    ├── navegacao/                 # Configuração de rotas
    │   └── NavegadorApp.js        # Navegação combinada (Bottom Tabs + Native Stack)
    ├── servicos/                  # Camada de dados e integrações externas
    │   ├── apiLivros.js           # Consumo da API REST Gutendex via fetch
    │   └── armazenamentoLocal.js  # Operações CRUD e persistência no AsyncStorage
    ├── telas/                     # Telas principais da aplicação (4 telas)
    │   ├── TelaExplorar.js        # Aba 1: Catálogo e filtro de busca
    │   ├── TelaDetalhes.js        # Stack: Informações do livro e botão salvar/remover
    │   ├── TelaMinhaEstante.js    # Aba 2: Lista de livros salvos localmente
    │   └── TelaAnotacoesLeitura.js# Stack: Edição de notas pessoais e status de leitura
    └── utilitarios/               # Funções auxiliares de formatação
```

---

## 🛠️ Tecnologias Utilizadas

- **React Native** & **Expo** (JavaScript)
- **React Navigation** (`@react-navigation/native`, `@react-navigation/bottom-tabs`, `@react-navigation/native-stack`)
- **AsyncStorage** (`@react-native-async-storage/async-storage`)
- **Expo Vector Icons** (`@expo/vector-icons`)
- **API REST:** [Gutendex API](https://gutendex.com/)

---

## 🚀 Como Executar o Projeto

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/franciscogabriel222111-commits/progdismov.git
   cd SEU-REPOSITORIO
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento Expo:**
   ```bash
   npx expo start
   ```

4. **Execute no dispositivo ou emulador:**
   - Leia o QR Code utilizando o aplicativo **Expo Go** no Android/iOS, ou pressione `a` no terminal para abrir no emulador Android.

---

## 👨‍💻 Autor

Desenvolvido para a prática individual da disciplina **Programação para Dispositivos Móveis** — **IFPI Campus Picos (2026.2)**.
