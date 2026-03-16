export const command = ["cekid"];

export const execute = async ({ ham, data }) => {
    const id = data.from.id;
    const user = data.from.first_name;
    ham.sendMessage(data.chat.id, `Hai ${user}, ID Telegram kamu adalah: ${id}`);
};
