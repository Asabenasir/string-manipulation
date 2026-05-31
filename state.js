// state.js

let currentString = "";
let previousString = "";

function setCurrentString(value) {
    previousString = currentString;
    currentString = value;
}

function getCurrentString() {
    return currentString;
}

function undo() {
    if (previousString === "") {
        console.log("Nothing to undo.");
        return;
    }
    currentString = previousString;
}

module.exports = {
    setCurrentString,
    getCurrentString,
    undo
};