// analyzer.js
// The receiver side: splits a received frame into its fields and checks the CRC.
// This file works only with bits, it does not touch the page.
// Needs: crc.js (crcDivide), frame.js (getFields)

// Check a received frame. generator is the same generator the sender used.
// The receiver divides the WHOLE received frame (data + the sender's CRC) by the
// generator. If nothing changed on the way, the remainder is all zeros (PASS).
// If any bit changed, the remainder is almost always not all zeros (FAIL).
function analyzeFrame(frame, generator) {
  const r = generator.length - 1;
  const result = crcDivide(frame, generator);
  const pass = /^0+$/.test(result.remainder);

  return {
    frame: frame,
    fields: getFields(frame.length, r),
    remainder: result.remainder,
    pass: pass
  };
}
