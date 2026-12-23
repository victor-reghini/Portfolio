# Conteúdo dinâmico (Firebase) e painel administrativo

Projetos, artigos, experiência, formação, habilidades e dados de contato/abertura ficam no **Firestore** e são editados em **`/#/admin`**, sem mexer no código nem publicar uma nova versão.

- Sem as variáveis `VITE_FIREBASE_*`, o site continua funcionando com o conteúdo embutido em `src/data/*` (é também o *fallback* se o Firestore ficar indisponível).
- Seção vazia no Firestore = o site usa o conteúdo embutido daquela seção.
- Os textos fixos da interface (menus, rótulos, botões) continuam em `src/data/translations.ts`.

## Configuração (uma vez)

1. **Firebase Console** → projeto → **Build → Firestore Database → Criar banco** (modo produção).
2. **Authentication → Método de login → Google → Ativar**. Em *Configurações → Domínios autorizados*, inclua o domínio do site (Netlify) e `localhost`.
3. **Configuração do app web**: já está em `.env.production` (valores públicos, usados no build). Para outro projeto/ambiente, use o modelo `.env.example` (local: `.env.local`; Netlify: *Environment variables*, que têm precedência sobre o arquivo). Gere o site de novo.
4. **Regras**: publique `firestore.rules` (Console → Firestore → Regras, ou `firebase deploy --only firestore:rules`).
5. **Primeiro acesso**: abra `https://SEU-SITE/#/admin` e entre com Google. A conta ainda não é administradora e a tela mostra o seu **UID**. No Console, em Firestore, crie a coleção `admins` com um documento cujo **ID é esse UID** (pode ficar sem campos). Recarregue.
6. No painel, clique em **Importar conteúdo atual**: o conteúdo embutido no código é copiado para o Firestore (não sobrescreve o que já existe). A partir daí tudo é editado pelo painel.

Quem não está em `admins/` consegue apenas **ler** o conteúdo público; nenhuma escrita é aceita (veja `firestore.rules`).

## Usando o painel

- **Idiomas**: escolha PT/EN/ES/IT/FR no topo do formulário. Idioma em branco usa o português, então é possível cadastrar só em português (ou traduzir depois).
- **Novo item**: botão *Novo…*; o ID é o identificador único (letras, números, `-`, `_`); em branco, é gerado a partir do título.
- **Ordem**: `order` menor aparece primeiro (projetos, experiência, formação, habilidades). Artigos ordenam pela data de publicação.
- **Tela dividida** (artigos): o botão *Tela dividida* mostra, ao lado do formulário, o artigo exatamente como aparece no site e atualiza a cada tecla, sem precisar salvar. Acompanha o idioma em edição (idiomas em branco herdam o português, como no site) e também funciona no modo JSON. Em telas largas (≥1280 px) fica lado a lado; em telas menores vai para baixo do formulário. A escolha fica guardada no navegador.
- **JSON**: botão *JSON* edita o documento inteiro (útil para colar conteúdo pronto).
- **Excluir**: sempre deixe ao menos 1 item por seção (seção vazia faz o site voltar ao conteúdo embutido).
- **Imagens**: informe uma URL (ou um caminho de `public/`, ex.: `./images/projetos/x.webp`). Se configurar o Firebase Storage (`VITE_FIREBASE_STORAGE_BUCKET`, plano Blaze) e publicar `storage.rules`, aparece o botão *Enviar*, que reduz a imagem e a converte para WebP.
- **Conteúdo público**: nada de variáveis de ambiente, hosts, chaves, custos ou dados reais de usuários nos textos e prints.

## Desenvolvimento e testes locais (emuladores)

```bash
npx firebase-tools@13 emulators:start --only auth,firestore --project demo-portfolio
VITE_FIREBASE_API_KEY=fake VITE_FIREBASE_PROJECT_ID=demo-portfolio VITE_FIREBASE_APP_ID=1:1:web:1 \
VITE_FIREBASE_AUTH_DOMAIN=localhost VITE_FIREBASE_EMULATOR=true npm run dev
```

Com `VITE_FIREBASE_EMULATOR=true` o painel oferece login por e-mail/senha apenas no emulador (nunca use isso em produção). O emulador de Firestore exige Java (`firebase-tools@13` roda com Java 21).

## Estrutura dos dados

| Coleção / documento | Conteúdo |
| :--- | :--- |
| `projects/{id}`, `articles/{id}`, `experiences/{id}`, `education/{id}`, `skillCategories/{id}` | um documento por item (mesmo formato dos tipos em `src/types`) |
| `site/profile` | contato, redes e textos da abertura do site |
| `admins/{uid}` | quem pode editar |

O formulário do painel é gerado de `src/content/schema.ts`; para ganhar um campo novo, adicione-o lá e use-o no componente.
