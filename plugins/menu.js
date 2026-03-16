export const command = ["menu"];

export const execute = async ({ ham, data }) => {
    const text = `
Hai ${data.from.first_name}, berikut daftar menu yang tersedia

/ai - berinteraksi dengan ai
/cekid - cek id telegram
/group - cek info grup
/ping - cek kecepatan latency
/getbase - mendapatkan base bot ini
`;

    const button = {
        reply_markup: {
            inline_keyboard: [
                [
                    { text: "AI", callback_data: "ai" },
                    { text: "Group", callback_data: "group" },
                    
                ],
                [{ text: "Cek ID", callback_data: "cekid" },{ text: "Ping", callback_data: "ping" },],
                [{ text: "Get Base", callback_data: "base" }]
            ]
        }
    };

    ham.sendMessage(data.chat.id, text, button);
};
