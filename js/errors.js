// errors.js
// Simulates the channel: flips bits in a frame to create transmission errors.
// This file works only with bit strings, it does not touch the page.
// Needs: nothing

// Turn "3,40,101" into a sorted list of bit positions, with no repeats.
// frameLength is used only to check that each position is inside the frame.
function parsePositions(text, frameLength) {
  const trimmed = text.trim();
  if (trimmed.length === 0) return [];

  const parts = trimmed.split(",").map(p => p.trim()).filter(p => p.length > 0);
  const positions = [];
  for (const part of parts) {
    if (!/^[0-9]+$/.test(part)) {
      throw new Error('Bit position "' + part + '" is not a whole number.');
    }
    const n = Number(part);
    if (n < 0 || n >= frameLength) {
      throw new Error("Bit position " + n + " is out of range (the frame has " +
                       frameLength + " bits: 0 to " + (frameLength - 1) + ").");
    }
    if (!positions.includes(n)) positions.push(n);
  }
  return positions.sort((a, b) => a - b);
}

// Flip the bits at the given positions (0 -> 1, 1 -> 0). Returns a new bit string;
// the original frame string is not changed.
function flipBits(frame, positions) {
  const bits = frame.split("");
  for (const pos of positions) {
    bits[pos] = bits[pos] === "0" ? "1" : "0";
  }
  return bits.join("");
}
