// frame.js
// Builds the frame. This file works only with bits, it does not touch the page.
// Frame: destination (48 bits) + source (48 bits) + type (16 bits) + data + CRC
// Needs: crc.js (crcDivide)

// Split a frame into its fields by position
function getFields(frameLength, r) {
  return [
    { key: "dest", start: 0,                end: 48 },
    { key: "src",  start: 48,               end: 96 },
    { key: "type", start: 96,               end: 112 },
    { key: "data", start: 112,              end: frameLength - r },
    { key: "fcs",  start: frameLength - r,  end: frameLength }
  ];
}

// Join the fields, calculate the CRC and put it at the end.
// All inputs are bit strings. generator is the bit string of the CRC generator.
function makeFrame(dest, src, type, data, generator) {
  const r = generator.length - 1;                  // length of the CRC value
  const body = dest + src + type + data;           // everything except the CRC
  const dividend = body + "0".repeat(r);           // the sender adds r zeros
  const result = crcDivide(dividend, generator);   // modulo-2 division

  const frame = body + result.remainder;           // the CRC goes at the end
  return {
    frame: frame,
    dividend: dividend,
    remainder: result.remainder,
    steps: result.steps,
    generator: generator,
    r: r,
    fields: getFields(frame.length, r)
  };
}
