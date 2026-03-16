export const command = ["start"]

export const execute = async ({ham, data}) => {
  const text = `Hallo ${data.from.first_name}! saya adalah assistent bot Telegram yang di kembangkan oleh @hamzzzoffc. Bot ini masih dalam tahap pengembangan.
  
   Ketik atau klik /menu untuk melihat fitur yang tersedia.`
   await ham.sendMessage(data.chat.id, text)
}