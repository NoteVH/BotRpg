// 1. importar Client, GatewayIntentBits e Events do discord.js

const {Client, GatewayIntentBits, Events} = require('discord.js');
// e os comandos (cada um mora no seu arquivo dentro de commands/)
const ping = require('./commands/ping.js');

// 2. criar o client com o intent Guilds
const client = new Client({intents: [GatewayIntentBits.Guilds]});

// 3. quando o bot ficar pronto, mostrar no terminal que ficou online
function onReady(ready){
    console.log("bot online");
}
client.once(Events.ClientReady, onReady);

// 5. quando alguém usar um comando, repassar para o arquivo do comando
function onInteraction(interaction){
    if(interaction.commandName === 'ping'){
        ping.execute(interaction);
    }

}
client.on(Events.InteractionCreate, onInteraction);

// 4. fazer login com o token do .env
client.login(process.env.DISCORD_TOKEN);
