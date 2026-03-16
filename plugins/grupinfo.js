export const command = ["group"];

export const execute = async ({ ham, data }) => {
    const name = data.chat.title;
    const id = data.chat.id;
    const type = data.chat.type;

    ham.sendMessage(
        data.chat.id,
        `
[ INFORMATION ]

Name Group: ${name}
ID Group: ${id}
Type Group: ${type}
`
    );
};
