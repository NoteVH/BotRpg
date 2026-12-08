// 1. importar o que precisa do discord.js
const {REST, Routes} = require('discord.js');
// e os comandos (cada um mora no seu arquivo dentro de commands/)
const ping = require('./commands/ping.js');

// 2. a "ficha" do comando /ping agora mora em commands/ping.js (ping.data)
// 3. criar o mensageiro que fala com o Discord
const rest = new REST().setToken(process.env.DISCORD_TOKEN);
// 4. mandar a lista de comandos para o servidor de teste
const adress = Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID);

const commands = [ping.data.toJSON()];
rest.put(adress, {body: commands});
