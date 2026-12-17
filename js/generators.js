// generators.js
// The CRC generators the user can choose.
// Each one is a bit string made from the powers of its polynomial.
// Needs: helpers.js (polynomialToBits)

const GENERATORS = {
  crc8:  polynomialToBits([8, 2, 1, 0]),                  // x^8 + x^2 + x + 1
  crc16: polynomialToBits([16, 12, 5, 0]),                // x^16 + x^12 + x^5 + 1 (CCITT)
  crc32: polynomialToBits([32, 26, 23, 22, 16, 12, 11, 10, 8, 7, 5, 4, 2, 1, 0])   // Ethernet
};
