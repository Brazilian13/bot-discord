require('dotenv').config();

const {
    Client,
    GatewayIntentBits,
    ActivityType
} = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages
    ]
});

// PROTEÇÃO
process.on('unhandledRejection', console.error);
process.on('uncaughtException', console.error);

// ONLINE
client.once('ready', () => {

    console.log(`✅ Backup online: ${client.user.tag}`);

    client.user.setPresence({
        activities: [
            {
                name: 'Sistema de Backup',
                type: ActivityType.Watching
            }
        ],
        status: 'idle'
    });

});

// COMANDO TESTE
client.on('messageCreate', async (message) => {

    if (message.author.bot) return;

    if (message.content === '!backup') {

        message.reply('✅ Backup funcionando corretamente.');

    }

});

client.login(process.env.TOKEN);