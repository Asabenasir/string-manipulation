// transformer.js

function toUpper(str) {
    return str.toUpperCase();
}

function toLower(str) {
    return str.toLowerCase();
}

function reverse(str) {
    return str.split("").reverse().join("");
}

function replaceChar(str, ch1, ch2) {
    return str.split(ch1).join(ch2);
}

module.exports = {
    toUpper,
    toLower,
    reverse,
    replaceChar
};