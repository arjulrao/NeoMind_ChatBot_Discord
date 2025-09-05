require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const { GoogleGenAI } = require('@google/genai');


const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
})

const ai = new GoogleGenAI({
    apiKey : process.env.GOOGLE_API_KEY
});

async function generateResponse(userMessage) {
    const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: userMessage,
        config: {
            systemInstruction : `
                Your name is NeoMind.
                Give answer in one line or one as short it's possible.
                Give answer in bullet points if it possible.
                Response generate in max 200 words or less.
            `
        }
    });

    return response.text;
}

client.once("ready", ()=> {
    console.log("Bot is Ready...");
});

client.on("messageCreate", async (message) => {
    const isBot = message.author.bot;
    
    if(isBot) return;

    const content = await generateResponse(message.content);
    if(content) {
        message.reply(content)
    } else {
        message.reply("Ask valid question..")
    }
})


client.login(process.env.DISCORD_BOT_TOKEN)