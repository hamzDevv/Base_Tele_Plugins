export const command = ["ai"];

export const execute = async ({ ham, data, query }) => {
  if(!query) {
    return ham.sendMessage(data.chat.id, "Contoh: /ai apakah arti bintang sebenarnya?")
  }
  
    const url = await fetch(
        `https://lax-orpin.vercel.app/api/ai/lax?q=${query}`
    );
    const res = await url.json();
    const result = res.result;

    ham.sendMessage(data.chat.id, result);
};
