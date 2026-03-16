export const command = ["ping"];

export const execute = async ({ ham, data }) => {
    const start = Date.now();
        const sent = await ham.sendMessage(data.chat.id, "🏓 Pong!");
        const latency = Date.now() - start;
        await ham.editMessageText(`🏓 Pong! \`${latency}ms\``, {
            chat_id: data.chat.id,
            message_id: sent.message_id,
            parse_mode: "Markdown"
        });
    
};