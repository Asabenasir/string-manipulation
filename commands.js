// commands.js

const transformer = require("./transformer");
const state = require("./state");

function executeCommand(input) {
    const parts = input.trim().split(" ");

    const command = parts[0].toUpperCase();

    let current = state.getCurrentString();

    switch (command) {

        case "U":
            state.setCurrentString(transformer.toUpper(current));
            break;

        case "L":
            state.setCurrentString(transformer.toLower(current));
            break;

        case "R":
            state.setCurrentString(transformer.reverse(current));
            break;

        case "C":
            if (parts.length < 3) {
                console.log("Invalid replace command. Use: C a b");
                return;
            }
            state.setCurrentString(
                transformer.replaceChar(current, parts[1], parts[2])
            );
            break;

        case "Z":
            state.undo();
            break;

        case "X":
            return "EXIT";

        default:
            console.log("Invalid command");
    }

    console.log("Current:", state.getCurrentString());
}

module.exports = {
    executeCommand
};