import fs from "fs";

export const command = ["base"];

export const execute = async ({ ham, data }) => {
    await ham.sendDocument(data.chat.id, fs.createReadStream("./baseTele.zip"), {
        caption: "Base Telegram bot type plugins ESM by @hamzzzoffc"
    });
};
