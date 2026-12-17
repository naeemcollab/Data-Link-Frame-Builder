// validation.js
// Reads the text the user typed, checks it, and changes it into bits.
// If the input is wrong, each function throws an error with a clear message.
// Needs: helpers.js (hexToBits, bytesToBits), generators.js (GENERATORS)

function readAddress(text, name) {
  const ok = /^([0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}$/.test(text.trim());
  if (!ok) {
    throw new Error(name + " must look like AA:BB:CC:DD:EE:01 (6 pairs of hex digits).");
  }
  return hexToBits(text.trim().replace(/[:-]/g, ""));
}

function readType(text) {
  if (!/^[0-9A-Fa-f]{4}$/.test(text.trim())) {
    throw new Error("Type must be exactly 4 hex digits, for example 0800.");
  }
  return hexToBits(text.trim());
}

function readData(text) {
  if (text.length === 0) {
    throw new Error("Data is empty. Type a short message.");
  }
  const bytes = new TextEncoder().encode(text);
  if (bytes.length > 100) {
    throw new Error("Data is too long for this tool (maximum 100 bytes).");
  }
  return bytesToBits(bytes);
}

function readGenerator(choice, customText) {
  if (choice !== "custom") return GENERATORS[choice];
  const bits = customText.trim();
  if (!/^1[01]+$/.test(bits) || bits.length > 33) {
    throw new Error("Custom generator must be 2 to 33 bits, made of 0 and 1, and must start with 1.");
  }
  return bits;
}
