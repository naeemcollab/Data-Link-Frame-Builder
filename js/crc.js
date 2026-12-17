// crc.js
// The CRC division (modulo-2). This is the main logic of the project.
// Divides the bit string by the generator.
// Returns the remainder and the list of XOR steps (to show them).
// Needs: nothing

function crcDivide(bits, generator) {
  const r = generator.length - 1;
  const work = bits.split("");
  const steps = [];

  for (let i = 0; i <= bits.length - generator.length; i++) {
    if (work[i] === "1") {
      // XOR the generator into the bits, starting at position i
      for (let j = 0; j < generator.length; j++) {
        work[i + j] = (work[i + j] === generator[j]) ? "0" : "1";
      }
      steps.push({ shift: i, result: work.join("") });   // save this step
    }
  }
  return { remainder: work.slice(work.length - r).join(""), steps: steps };
}
