const fs = require("fs");

const INPUT_FILE = process.argv[2] || "input.json";

// Read JSON
let raw = fs.readFileSync(INPUT_FILE);
let data = JSON.parse(raw);

// Convert base-N string to BigInt
function convert(value, base) {
    let result = 0n;
    base = BigInt(base);

    for (let ch of value.toLowerCase()) {
        let digit = (ch >= '0' && ch <= '9')
            ? BigInt(ch.charCodeAt(0) - 48)
            : BigInt(ch.charCodeAt(0) - 87);

        result = result * base + digit;
    }
    return result;
}

// Constant term C is Y at x = 1
let firstPoint = data["1"];
let C = convert(firstPoint.value, parseInt(firstPoint.base));

console.log(String(C));
