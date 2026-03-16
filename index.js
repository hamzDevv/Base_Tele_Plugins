import dotenv from "dotenv";
import Telegram from "node-telegram-bot-api";
dotenv.config();
import chalk from "chalk";
import fs from "fs";
import figlet from "figlet";
import boxen from "boxen";

const token = process.env.TOKEN;
const ham = new Telegram(token, { polling: true });
const plugins = [];
const files = fs.readdirSync("./plugins");

const loadPlugin = async () => {
    try {
        for (let file of files) {
            const plugin = await import(`./plugins/${file}`);
            plugins.push(plugin);
        }
    } catch (error) {
        console.log(error);
    }
};

loadPlugin();

ham.on("message", async data => {
    const prefix = "/";
    if (!data.text) return;

    const username = chalk.green(`[ ${data.from.username} ]`);
    const msg = data.text;
    const msgLog = chalk.blue(msg);
    console.log(username, "—>", msgLog);
    console.log(data);

    if (!msg.startsWith(prefix)) return;

    const args = msg.slice(prefix.length).trim().split(" ");
    const command = args.shift().toLowerCase();
    const query = args.join(" ");

    try {
        for (let plugin of plugins) {
            if (plugin.command.includes(command)) {
                plugin.execute({ ham, data, query });
            }
        }
    } catch (error) {
        console.log(error);
    }
});

ham.on("callback_query", async query => {
    const command = query.data;

    for (let plugin of plugins) {
        if (plugin.command.includes(command)) {
            plugin.execute({
                ham,
                data: query.message
            });
        }
    }
});

const banner = figlet.textSync("\n\nHAMZZZOFFC", {
    font: "ANSI Shadow",
    horizontalLayout: "default",
    verticalLayout: "default"
});

console.log(chalk.cyan(banner));

const info = `
  ${chalk.green("Status")}          : Running
  ${chalk.yellow("Bot")}             : Telebot
  ${chalk.cyan("Total Features")}  : ${files.length}
  ${chalk.blue("Version")}         : 1.0.0
  ${chalk.magenta("Author")}          : Hamz
  ${chalk.red("Mode")}            : Development
`;

console.log(info);

console.log(chalk.green("🚀 Bot Is Running...\n"));
