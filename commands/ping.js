// Tudo do /ping num lugar só: a ficha (data) + a resposta (execute)
const {SlashCommandBuilder} = require('discord.js');

// ficha do comando (veio do deploy-commands.js)
const pingCommand = new SlashCommandBuilder().setName('ping').setDescription('responde com pong!');

// resposta do comando (veio do index.js)
// sem o if: este arquivo só é chamado quando o comando JÁ É o /ping
function execute(interaction){
    interaction.reply("pong!");
}

// o que este arquivo entrega para quem fizer require('./commands/ping.js')
module.exports = {data: pingCommand, execute: execute};
