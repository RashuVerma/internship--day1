const fs = require("fs/promises");

async function logger(){
    const message = process.argv[2];


    if(!message){
    console.log("Please provide message");
    return;
    }

    const now = new Date();

    const timeStamp =
            now.getFullYear() + "-" +
            String(now.getMonth() + 1).padStart(2, "0") + "-" +
            String(now.getDate()).padStart(2, "0") + " " +
            String(now.getHours()).padStart(2, "0") + ":" +
            String(now.getMinutes()).padStart(2, "0") + ":" +
            String(now.getSeconds()).padStart(2, "0");

        const logEntry = `[${timeStamp}] ${message}\n`;

        try{
            await fs.appendFile("log.txt", logEntry);
            console.log("Log saved");
        }catch (error) {
            console.error(error.message);
        }
}

logger();