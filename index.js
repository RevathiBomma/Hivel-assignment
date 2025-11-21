const fs = require("fs");

// Choose input file (default: input.json)
const SOURCE = process.argv[2] || "input.json";

// Load JSON content
const fileContent = fs.readFileSync(SOURCE);
const jsonData = JSON.parse(fileContent);

// Function: convert base-N string → BigInt
function toBigInt(val, baseNum) {
    let total = 0n;
    let bigBase = BigInt(baseNum);

    for (let c of val.toLowerCase()) {
        let d = (c >= "0" && c <= "9")
            ? BigInt(c.charCodeAt(0) - 48)
            : BigInt(c.charCodeAt(0) - 87); // a → 10, b → 11, etc.

        total = total * bigBase + d;
    }

    return total;
}

// Extract the root at x = 1 (constant term)
const rootOne = jsonData["1"];
const baseValue = parseInt(rootOne.base);
const constantTerm = toBigInt(rootOne.value, baseValue);

// Print result
console.log(String(constantTerm));
