# TMX Earth - Análise Aprofundada do Projeto

## 📋 Resumo Executivo

**TMX Earth** é uma aplicação web Frontend construída em **React 19 + TypeScript** que permite pesquisar e visualizar informações detalhadas sobre países do mundo utilizando a API `countries.dev` (com normalização defensiva para payloads incompletos).

- **Versão:** 2.1.0
- **Tipo:** Single Page Application (SPA) com Module Federation
- **Stack Principal:** React 19, Redux Toolkit, TanStack Query v5, TypeScript, Webpack 5
- **APIs Externas:** [`countries.dev`](https://countries.dev/) (migrada de REST Countries v3.1; o contrato de campos é mantido por compatibilidade)

---

## 🏗️ Arquitetura do Projeto

### Camadas de Aplicação

```
┌─────────────────────────────────────┐
│     UI Components (React)           │
│  ├─ ListCountries (Autocomplete)    │
│  ├─ InfoCountries (Details)         │
│  └─ Mount Components (Data Display) │
└────────────┬────────────────────────┘
             ↓
┌─────────────────────────────────────┐
│  Redux Toolkit (selected country)   │
│  TanStack Query v5 (remote data)    │
└────────────┬────────────────────────┘
             ↓
┌─────────────────────────────────────┐
│   API Integration Layer             │
│  ├─ Request Service (toRequestAll)  │
│  ├─ Request Service (toRequestOne)  │
│  ├─ normalizeCountry* (defensive)   │
│  └─ Axios Instance (api client)     │
└────────────┬────────────────────────┘
             ↓
┌─────────────────────────────────────┐
│  countries.dev (External API)       │
│  https://countries.dev/             │
└─────────────────────────────────────┘
```

### Estrutura de Diretórios

```
src/
├── components/              # Componentes React
│   ├── ListCountries.tsx   # Select dropdown para países
│   ├── Countries/
│   │   └── InfoCountries.tsx # Exibição de detalhes
│   ├── Load/
│   │   └── loading.tsx     # Componente de loading
│   ├── Mount/
│   │   ├── mountListCountries.tsx
│   │   └── sectionList.tsx
│   ├── Skeleton/
│   │   └── Skeleton.tsx    # Skeleton Loading (AppLoading)
│   └── ___tests__/         # Testes dos componentes
├── feature/
│   └── country/
│       └── countrySlice.ts # Redux slice
├── service/
│   ├── request.ts          # Requisições API
│   └── request.spec.ts     # Testes do serviço
├── model/
│   └── api.ts              # Configuração Axios
├── interfaces/
│   └── index.ts            # TypeScript interfaces/types
├── constants/
│   └── constants.ts        # Constantes da app
├── utils/
│   ├── alphabeticalOrder.ts
│   ├── parse-number.ts
│   └── styleScope.ts       # Shadow DOM styling
├── store/
│   └── store.ts            # Redux store
├── styles/
│   ├── global.scss         # Estilos globais
│   └── components.module.scss # Estilos modulares
├── App.tsx                 # Componente raiz
├── bootstrap.tsx           # Entry point
└── index.ts                # Main file
```

---

## 🔄 Fluxo de Dados

### 1. Inicialização da Aplicação

```typescript
// App.tsx - Configuração principal
→ Redux Provider (store)
→ React Query Provider (queryClient)
→ Shadow DOM criado para encapsulamento
→ ListCountries + InfoCountries renderizados
```

### 2. Seleção de País

```
Usuário seleciona país no <select>
    ↓
ListCountries.tsx dispara: dispatch(update(countryName))
    ↓
Redux atualiza state.country.country
    ↓
InfoCountries.tsx (useSelector) detecta mudança
    ↓
Chamada a toRequestOne(countryName)
    ↓
Rendering da informação do país
```

### 3. Carregamento Inicial de Países

```
App monta
    ↓
ListCountries.tsx executa useQuery({ queryKey: ['requestAll'], queryFn: toRequestAll })
    ↓
toRequestAll() faz GET /countries e normaliza a resposta
    ↓
Dados ordenados alfabeticamente
    ↓
CountryAutocomplete preenchido com opções
```

---

## 🛠️ Componentes Principais

### ListCountries.tsx
- **Responsabilidade:** Listar e filtrar todos os países via `CountryAutocomplete`
- **Estados:** isError, isPending (via TanStack Query v5)
- **Ações:** Dispatch `update()` ao selecionar país
- **Dados:** Via `useQuery({ queryKey: ['requestAll'], queryFn: toRequestAll })`

```typescript
const { data, isError, isPending } = useQuery({ queryKey: ['requestAll'], queryFn: toRequestAll })
const countries = alphabeticalOrderData((data as { data?: Country[] } | undefined)?.data ?? [])
```

### InfoCountries.tsx
- **Responsabilidade:** Exibir detalhes do país selecionado
- **Dependência:** Redux state (country)
- **Estados:** AppLoading, Warning, Error
- **Dados:** Via `toRequestOne(countryName)`

```typescript
const country = useSelector((state: ICountry) => state.country.country)
```

### MountListCountries.tsx
- **Responsabilidade:** Renderizar layout dos detalhes
- **Props:** dados completos do país
- **Subitens:** sectionList.tsx para seções específicas

### Loading.tsx
- **Responsabilidade:** Componentes de loading/erro
- **Props:** type (info, danger, warning), children (mensagem)

### Skeleton.tsx (AppLoading)
- **Responsabilidade:** Skeleton loading para UX melhorada

---

## 📦 Redux State Management

### Country Slice
```typescript
// state.country = { country: string }
// Initial: { country: 'Brazil' }
// Action: update(payload: string) → { country: payload }
```

**Mutações Disponíveis:**
- `update(value: string)` - Atualiza o país selecionado

**Seleção de State:**
```typescript
const country = useSelector((state: ICountry) => state.country.country)
```

---

## 🌐 Integração com API `countries.dev`

### Endpoints Utilizados

| Método | Endpoint | Uso |
|--------|----------|-----|
| GET | `/countries` | Lista todos os países |
| GET | `/countries/alpha/{cca3}` | Busca por código ISO de 3 letras |
| GET | `/countries/name/{country}` | Busca país por nome |

### Axios Configuration
```typescript
// src/model/api.ts
baseURL: 'https://countries.dev/'
timeout: 10000 (10 segundos)
```

### Request Services

Ambos os serviços normalizam a resposta com `normalizeCountryResponse` (campos ausentes recebem `'Unavailable'`, `''`, `{}` ou `[]`):

**toRequestAll()** - Retorna todos os países
```typescript
Promise<{ data: Country[], status: number }>
```

**toRequestOne(country: string)** - Retorna país(es) específico(s)
```typescript
Promise<{ data: Country[], status: number }>
```

---

## 📊 Data Models

### ICommonName (Listagem)
```typescript
{
  name: { common: string }
  flag: string
}
```

### TListData (Detalhes Completos)
```typescript
{
  coatOfArms: { svg: string }
  flags: { svg: string }
  currencies: { [key]: { name, symbol } }
  name: { official, nativeName, common }
  capital: string
  region: string
  subregion: string
  languages: Object
  borders: []
  population: number
  area: number
  tld: []
}
```

---

## 🎨 Styling & Encapsulamento

### Shadow DOM
- **Arquivo:** `src/utils/styleScope.ts`
- **Objetivo:** Encapsular estilos da aplicação
- **Localização:** `#tmx-earth` section

```typescript
// App.tsx
const shadowRoot = sectionRef.current.attachShadow({ mode: 'open' })
// Integração com React Portal
createPortal(<App />, shadowRoot)
```

### SCSS Modules
- **Global:** `src/styles/global.scss`
- **Componentes:** `src/styles/components.module.scss`
- **Loader:** Style-loader com injeção customizada

---

## 🧪 Testes

### Estrutura de Testes
```
src/components/___tests__/
├── InfoCoutries.spec.tsx     # Testes do componente de detalhes
├── ListCoutries.spec.tsx     # Testes do componente de listagem
├── loading.spec.tsx          # Testes do loading
├── mountListCountries.spec.tsx # Testes do mount
└── __snapshots__/            # Snapshots dos testes
```

### Configuração Jest
```json
{
  "transformIgnorePatterns": ["node_modules/(?!axios)/"]
}
```

**Command:** `yarn test` - Executa com coverage e sem watch

---

## 🔧 Build & Deployment

### Webpack Configuration
- **Entry:** `src/index.ts`
- **Output:** `build/` directory
- **Plugin:** HTML Webpack Plugin
- **Module Federation:** Preparado para micro-frontends

### Build Targets
- **Development:** Webpack Dev Server (Hot Module Replacement)
- **Production:** Minified bundle com code splitting

### Deployment & Release
- **Plataforma:** GitHub Pages
- **Homepage:** https://tjmelo.github.io/tmx-earth
- **Gatilho:** manual — `yarn deploy` (`gh workflow run deploy.yml --ref main`) ou **Actions → Deploy → Run workflow**; merge em `main` não dispara deploy
- **Workflow `Deploy`:** `yarn stylelint` → `yarn test` → `yarn build` → publica `build/` via `peaceiris/actions-gh-pages` → `semantic-release` na branch `release/next` (PR de release auto-merge para `main` protegida, tag `vX.Y.Z` e GitHub Release) → publica imagens Docker `tmwd/tmx-earth` e `ghcr.io/tjmelo/tmx-earth`

**Deploy Script:**
```bash
yarn build      # build local de produção (opcional)
yarn serve      # preview local em http://localhost:3000
yarn deploy     # dispara o workflow Deploy no GitHub Actions
```

Consulte a seção **[📦 Build & Deploy](../README.md#build-deploy)** e **[🔄 Feature-to-Release Workflow](../README.md#feature-release)** do README para o passo a passo completo.

---

## 📚 Dependencies & Tools

### Frontend Framework
- **React 19.3.1** - UI library
- **React-DOM 19.3.1** - React rendering
- **@tanstack/react-query 5.108.9** - Server state management
- **React-Redux 9.1.1** - Redux bindings

### State Management
- **@reduxjs/toolkit 2.2.3** - Redux utilities
- **Redux** - State container (apenas país selecionado)

### Styling
- **Bootstrap 5.3.3** - CSS via CDN dentro do Shadow DOM
- **SCSS/SASS** - CSS preprocessing (`global.scss`, `components.module.scss`)
- **`@emotion/css` 11.13.5** - CSS-in-JS
- **`shadowStyles.ts`** - tema M3-like injetado no Shadow DOM (sem `@mui/material`)

### HTTP Client
- **Axios 1.6.8** - HTTP requests

### Build & Dev Tools
- **Webpack 5.97.1** - Bundler (+ Module Federation `./TmxEarth`)
- **Webpack-dev-server 5.2.0** - Dev server (porta 3000)
- **TypeScript 5.4.5** - Type checking (`strict: true`)
- **Babel 7.26.7** - JavaScript transpiler

### Testing & Quality
- **@testing-library/react 16.3.3** - Component testing
- **Jest** via `react-scripts 5.0.1` - Test runner (com coverage)
- **Stylelint 16.4.0** - CSS linter
- **semantic-release 24.2.9** - Versionamento e releases

---

## ⚙️ TypeScript Configuration

```typescript
{
  "target": "es5",                          // Suporta IE11+
  "lib": ["dom", "dom.iterable", "esnext"], // APIs disponíveis
  "strict": true,                           // Type checking rigoroso
  "jsx": "react-jsx",                       // JSX automático (React 17+)
  "module": "esnext",
  "moduleResolution": "node"
}
```

---

## 🚀 Performance Considerations

1. **TanStack Query Caching** - Dados de países cacheados
2. **Code Splitting** - Module Federation ready
3. **Lazy Loading** - Suspense boundaries (Loading fallback)
4. **Shadow DOM** - Encapsulamento de estilos (sem CSS bleeding)
5. **Alphabetical Ordering** - Performante em memória

---

## 🔐 Security Notes

- **API External:** `countries.dev` é pública, sem auth necessária
- **Timeout:** 10s em requisições Axios
- **CORS:** Configurado para origin da API
- **Input:** Validação de country name em toRequestOne

---

## 📝 Conventions

### Naming
- Componentes: PascalCase (React)
- Arquivos: camelCase ou PascalCase
- Funções Utilitárias: camelCase com prefixo (toRequest*, alphabeticalOrder*)
- Redux Slices: Sufixo "Slice"

### File Organization
- Um componente principal por arquivo
- Testes ao lado com `.spec.tsx`
- Tipos em `interfaces/index.ts`
- Configurações em `constants/constants.ts`

### Imports
```typescript
// Preferência: absolute imports não configurados
// Relative: '../' para sair de diretórios
import { ICommonName } from '../interfaces'
```

---

## 🎯 Key Metrics

| Métrica | Valor |
|---------|-------|
| React Version | 19.3.1 |
| TypeScript Version | 5.4.5 |
| TanStack Query Version | 5.108.9 |
| Redux Slices | 1 (country) |
| API Endpoints | 3 (`/countries`, `/countries/alpha/{cca3}`, `/countries/name/{name}`) |
| Test Files | 8 suítes |
| Lines of Source Code | ~500 (est.) |

---

## 🔮 Pontos de Extensão

1. **Novos Reducers Redux** - Adicionar em `feature/` e registrar em store
2. **Novos Componentes** - Seguir padrão em `components/`
3. **Novos Endpoints API** - Expandir `service/request.ts`
4. **Novos Styles** - Usar `shadowStyles.ts` (Shadow DOM), `components.module.scss` ou `global.scss`
5. **Module Federation** - Webpack já preparado para micro-frontends
6. **Testes** - Adicionar .spec.tsx no `___tests__/` correspondente
