import dotenv from "dotenv";
dotenv.config();

import {
  Client,
  GatewayIntentBits,
  Events,
  REST,
  Routes,
  SlashCommandBuilder
} from "discord.js";

import { GoogleGenAI } from "@google/genai";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const command = new SlashCommandBuilder()
  .setName("ai")
  .setDescription("Ask Gemini AI a question")
  .addStringOption(option =>
    option
      .setName("prompt")
      .setDescription("Your question")
      .setRequired(true)
  );

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);
