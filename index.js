require('dotenv').config();
const { Client, GatewayIntentBits, Partials } = require('discord.js');
const readline = require('readline');

const GUILD_ID = process.env.GUILD_ID;
const MENSAJE = '¡Unete a https://discord.gg/gatitos2 que te lo vas a pasar genial!';
const DELAY_MS = 1200;
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
  ],
  partials: [Partials.GuildMember, Partials.User],
});

client.once('ready', () => {
  console.log(`Bot conectado como ${client.user.tag}`);
  console.log('Escribe "enviar" en la consola y presioná Enter para mandar el mensaje a todos los miembros.');
  console.log('Escribe "salir" para cerrar el bot.\n');
});

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function enviarMensajeATodos() {
  const guild = client.guilds.cache.get(GUILD_ID);
  if (!guild) {
    console.error('No se encontró el servidor con ese GUILD_ID. Revisá el .env');
    return;
  }

  console.log(`Obteniendo lista de miembros de "${guild.name}"...`);
  const members = await guild.members.fetch();
  const noBots = members.filter((m) => !m.user.bot);

  console.log(`Se van a intentar enviar mensajes a ${noBots.size} miembros.`);

  let enviados = 0;
  let fallidos = 0;

  for (const member of noBots.values()) {
    try {
      await member.send(MENSAJE);
      enviados++;
      console.log(`Enviado a ${member.user.tag}`);
    } catch (err) {
      fallidos++;
      console.log(`No se pudo enviar a ${member.user.tag} (probablemente tiene los DMs cerrados)`);
    }
    await sleep(DELAY_MS);
  }

  console.log(`\nResumen: ${enviados} enviados, ${fallidos} fallidos.\n`);
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

rl.on('line', async (line) => {
  const comando = line.trim().toLowerCase();

  if (comando === 'enviar') {
    await enviarMensajeATodos();
  } else if (comando === 'salir') {
    console.log('Cerrando el bot...');
    client.destroy();
    process.exit(0);
  } else {
    console.log('Comando no reconocido. Usá "enviar" o "salir".');
  }
});

client.login(process.env.BOT_TOKEN);
