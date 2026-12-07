# Code Arena - Simulado de Lógica

Plataforma web de desafios de lógica (estilo Code Wars) com:
- seleção de linguagem (**JavaScript** e **Python**)
- seleção de **bloco** (4 blocos por linguagem)
- **cronômetro de 1 hora por bloco** (inicia ao começar o bloco)
- validação automática por testes
- cadastro de nome e **ranking por bloco** via **Firebase Firestore**

## Estrutura

- `index.html`, `styles.css`, `app.js` — frontend (GitHub Pages)
- `firebase-config.js` — configuração do Firebase (Firestore)
- `firestore.rules` — regras de segurança sugeridas para a coleção do ranking
- `favicon.ico` — ícone da aba do navegador (16×16 e 32×32)

## Fluxo

1. O usuário escolhe a linguagem (JavaScript ou Python)
2. Escolhe um bloco
3. Confirma o início do bloco (o cronômetro de 1h do bloco começa)
4. Resolve os desafios e roda os testes
5. Ao finalizar o bloco, informa o nome e salva o resultado no ranking (Firestore)

## Firebase / Firestore

### 1. Criar projeto

1. Acesse https://console.firebase.google.com/
2. Crie um projeto
3. Adicione um app Web
4. Ative o **Firestore Database**

### 2. Configurar o front

Edite `firebase-config.js` com os dados do seu app Web:

```js
window.FIREBASE_CONFIG = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};
```

### 3. Regras do Firestore

No Firebase Console, abra **Firestore Database > Rules** e cole o conteúdo de `firestore.rules`.

 coleção usada: `block_results`

Documentos salvos com:
- `playerName` (string)
- `lang` (`javascript` | `python`)
- `blockNum` (number)
- `solved`, `total` (number)
- `timeMs` (number)
- `completed` (boolean)
- `createdAt` (server timestamp)

### 4. Publicar no GitHub Pages

1. Faça push dos arquivos para o GitHub
2. No repositório: **Settings > Pages**
3. Source: `Deploy from a branch`
4. Branch: `main` (ou a sua) / pasta `/ (root)`

## Ranking

O ranking é exibido na tela de seleção de blocos. Ele é por bloco e linguagem e mostra:

- resumo com número de competidores, melhor tempo e blocos concluídos;
- pódio com os 3 primeiros colocados (trofés e medalhas);
- tabela completa com posição, jogador, desafios resolvidos, tempo e status.

Regra para "melhor resultado por jogador" no bloco:
1. mais desafios resolvidos
2. bloco concluído
3. menor tempo
4. registro mais antigo (desempate)

## Observações

- O Firebase SDK é carregado via CDN no `index.html`.
- A validação JavaScript roda localmente no navegador.
- A validação Python usa **Pyodide** via CDN (precisa de internet na primeira execução).
- Para uma competição real/anti-trapaça, o ideal é validar as soluções em backend/sandbox. As regras do Firestore ajudam a evitar gravações inválidas, mas não impedem envio humano de tempos falsos.
