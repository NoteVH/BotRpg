<div align="center">

# 🎲 BotRpg

**Bot de Discord para mesas de _Ordem Paranormal_, com homebrew de _Black Clover_.**
Rola perícias, usa skills e mostra o status de cada agente direto da ficha no [C.R.I.S.](https://crisordemparanormal.com)

![Node.js](https://img.shields.io/badge/Node.js-24-339933?logo=nodedotjs&logoColor=white)
![discord.js](https://img.shields.io/badge/discord.js-v14-5865F2?logo=discord&logoColor=white)
![Status](https://img.shields.io/badge/status-em%20desenvolvimento-orange)
![Feito aprendendo](https://img.shields.io/badge/feito-aprendendo%20JS-yellow)

</div>

---

## 📖 Sobre

O BotRpg nasceu para a minha mesa de RPG. A gente joga **Ordem Paranormal** com um homebrew de **Black Clover**, e as fichas ficam no site **C.R.I.S.**. A ideia é que cada jogador **vincule a própria ficha** no Discord e, a partir daí, role perícias, use magias e acompanhe PV/SAN/PD sem precisar sair do chat.

Este projeto também é o meu **caminho de aprendizado em JavaScript**: estou escrevendo o código fase por fase, entendendo cada linha.

## ✨ Funcionalidades

| Comando | O que faz | Status |
|---|---|---|
| `/ping` | Testa se o bot está respondendo | ✅ Pronto |
| `/pericia` | Rola uma perícia usando atributo + bônus da ficha | 🔜 Fase 3 |
| `/status` | Mostra PV, SAN, PD/PE, NEX e classe do agente | 🔜 Fase 3 |
| `/skill` | Usa uma habilidade da ficha: calcula custo em PD, dano e cópias | 🔜 Fase 4 |
| `/vincular` | Cada jogador escolhe a própria ficha da campanha no C.R.I.S. | 🔜 Fase 7 |
| `/desvincular` | Remove um vínculo (só o mestre) | 🔜 Fase 7 |
| `/armazem` | Inventário dimensional com limite de espaço = 5 × Intelecto | 💡 Extra |

## 🗺️ Roadmap

- [x] **Fase 0:** ambiente (Node, bot no Developer Portal, servidor de teste)
- [x] **Fase 1:** bot online com `/ping` e comandos organizados em `commands/`
- [x] **Fase 2:** funções de dados em `dice.js` (teste do Ordem e dano)
- [ ] **Fase 3:** ler uma ficha de teste em JSON (`/pericia`, `/status`) 🟡 em andamento (ficha de teste pronta)
- [ ] **Fase 4:** skills a partir do texto da ficha (`[bot] ...`, `Custo: X PD`, `Dano: XdY`)
- [ ] **Fase 5:** investigar a página de campanha do C.R.I.S.
- [ ] **Fase 6:** ligar o bot ao C.R.I.S. (Firestore ou userscript)
- [ ] **Fase 7:** `/vincular` e `/desvincular`
- [ ] **Fase 8:** hospedagem gratuita 24h
- [ ] **Extras:** `/armazem`, trilhas sonoras de cena, assistente de builds com IA

## 🚀 Como rodar

**Pré-requisito:** [Node.js](https://nodejs.org) 20.6 ou mais novo (o projeto usa o `--env-file`, que já vem no Node).

1. **Clone e instale as dependências**
   ```bash
   git clone https://github.com/NoteVH/BotRpg.git
   cd BotRpg
   npm install
   ```

2. **Configure as variáveis.** Copie o `.env.example` para `.env` e preencha:
   ```env
   DISCORD_TOKEN=token_do_bot        # Developer Portal → Bot → Reset Token
   CLIENT_ID=id_da_aplicacao         # Developer Portal → General Information
   GUILD_ID=id_do_servidor_de_teste  # Discord → Modo desenvolvedor → botão direito no servidor → Copiar ID
   ```
   > ⚠️ O `.env` guarda o token do bot e **nunca** deve ir para o GitHub (já está no `.gitignore`).

3. **Registre os comandos** no servidor de teste (rode de novo sempre que criar ou mudar um comando):
   ```bash
   npm run deploy
   ```

4. **Ligue o bot**
   ```bash
   npm start
   ```
   Se aparecer `bot online` no terminal, é só usar `/ping` no Discord. 🏓

## 🗂️ Estrutura

```
BotRpg/
├── commands/
│   └── ping.js           # cada comando: ficha (data) + resposta (execute)
├── dice.js               # rolagens: teste do Ordem (maior de N d20) e dano ("2d6+3")
├── fichas/
│   └── regis.json        # ficha de teste (atributos, PV, PD e perícias) para a Fase 3
├── deploy-commands.js    # registra os comandos no Discord
├── index.js              # liga o bot e repassa cada comando para o arquivo certo
├── .env.example          # modelo das variáveis de ambiente
└── package.json
```

## 🎲 Sobre o sistema

- **Ordem Paranormal RPG**: o teste é rolar uma quantidade de d20 igual ao atributo e ficar com o maior resultado, somando os bônus da perícia (atributo 0 → rola 2d20 e fica com o menor).
- **Homebrew de Black Clover**: magias gastam **PD** (no lugar de PE), e skills como *Arsenal Duplicado* escalam por grau (base → discente → verdadeira).
- **C.R.I.S.**: site de fichas da comunidade, sem API oficial. Por isso a integração está planejada para uma fase própria.

---

<div align="center">
<sub>Projeto de fã, feito para uma mesa entre amigos. Não tem ligação oficial com Ordem Paranormal, C.R.I.S. ou Black Clover.</sub>
</div>
