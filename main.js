const DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const numInput = document.getElementById("num");
const fromInput = document.getElementById("from");
const toInput = document.getElementById("to");
const resultOutput = document.getElementById("result");

function convertBase(input, fromBase, toBase) {
    if (
        !Number.isInteger(fromBase) ||
        !Number.isInteger(toBase) ||
        fromBase < 2 ||
        fromBase > DIGITS.length ||
        toBase < 2 ||
        toBase > DIGITS.length
    ) {
        throw new RangeError(`Bases must be whole numbers from 2 to ${DIGITS.length}`);
    }

    let text = input.trim().toUpperCase();
    if (!text) throw new Error("Enter a number");

    const isNegative = text.startsWith("-");
    if (isNegative || text.startsWith("+")) text = text.slice(1);
    if (!text) throw new Error("No digits provided");

    const src = BigInt(fromBase);
    let value = 0n;

    for (const ch of text) {
        const digit = DIGITS.indexOf(ch);
        if (digit === -1 || digit >= fromBase) {
            throw new Error(`Invalid digit "${ch}" for base ${fromBase}`);
        }
        value = value * src + BigInt(digit);
    }

    if (value === 0n) return "0";

    const dst = BigInt(toBase);
    let out = "";
    while (value > 0n) {
        out = DIGITS[Number(value % dst)] + out;
        value /= dst;
    }

    return isNegative ? `-${out}` : out;
}

function update() {
    try {
        const fromBase = Number(fromInput.value);
        const toBase = Number(toInput.value);
        resultOutput.textContent = convertBase(numInput.value, fromBase, toBase);
    } catch (err) {
        resultOutput.textContent = err.message;
    }
}

numInput.addEventListener("input", update);
fromInput.addEventListener("input", update);
toInput.addEventListener("input", update);
update();
