// helpers.js
// Small functions that change data from one form to another
// (bytes, hex and bits). The other files use them.

// Turn bytes (numbers 0-255) into a string of bits
function bytesToBits(bytes) {
  return Array.from(bytes).map(b => b.toString(2).padStart(8, "0")).join("");
}

// Turn a hex string like "0800" into bits
function hexToBits(hex) {
  return hex.split("").map(h => parseInt(h, 16).toString(2).padStart(4, "0")).join("");
}

// Turn bits into a hex string (length of bits must be a multiple of 4)
function bitsToHex(bits) {
  let hex = "";
  for (let i = 0; i < bits.length; i += 4) {
    hex += parseInt(bits.slice(i, i + 4), 2).toString(16);
  }
  return hex.toUpperCase();
}

// Make the bit string of a generator from its powers, e.g. [8,2,1,0] -> "100000111"
function polynomialToBits(powers) {
  const highest = Math.max(...powers);
  let bits = "";
  for (let p = highest; p >= 0; p--) {
    bits += powers.includes(p) ? "1" : "0";
  }
  return bits;
}
