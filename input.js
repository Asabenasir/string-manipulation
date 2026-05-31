// input.js

const readline = require("readline");
const commands = require("./commands");
const state = require("./state");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function askForSentence() {
    rl.question("Enter a sentence: ", function(input) {

        let sentence = input.trim();

        if (sentence.length === 0) {
            console.log("Error: empty input");
            return askForSentence();
        }

        if (sentence.length < 20) {
            console.log("Error: minimum 20 characters required");
            return askForSentence();
        }

        state.setCurrentString(sentence);

        console.log("Valid sentence accepted.");
        askForCommand();
    });
}

function askForCommand() {
    rl.question("Enter command: ", function(cmd) {

        const result = commands.executeCommand(cmd);

        if (result === "EXIT") {
            console.log("\nFinal String:");
            console.log(state.getCurrentString());
            rl.close();
            return;
        }

        askForCommand();
    });
}

module.exports = {
    askForSentence
};