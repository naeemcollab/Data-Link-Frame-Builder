# Data Link Layer Frame Builder and Analyzer

CSE 312 Data Communication Lab project, Green University of Bangladesh.
Naeem Islam, ID 242002069, Section 242_D1.

A web tool that builds a data link layer frame and adds a CRC value (the frame check sequence) at the end. The CRC division is written in C and runs in the browser (compiled to WebAssembly).

## Why this project

On a wired network such as Ethernet, data travels inside frames, and every frame ends with a CRC value. If a bit changes on the way, the receiver finds that the CRC does not match and drops the frame. Switches and network cards show these as "CRC errors" or "FCS errors". This tool shows what is inside a frame and how the CRC is made.

## Status: in progress

Done:
- Frame builder with destination address, source address, type and data
- Text to binary and hex view, with a color for each field
- CRC generators: CRC-8, CRC-16 (CCITT), CRC-32 and a custom generator
- CRC division written in C, with the division steps shown
- Messages for wrong input (bad address, empty data, and so on)

Next:
- Error injection (flip one bit or a few bits in a row)
- Frame analyzer that splits the frame into fields and checks the CRC (PASS or FAIL)

## How to run

Download or clone the folder and double-click `index.html`. It works offline in Chrome or Firefox. No server and no installation are needed.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The web page (HTML, CSS and JavaScript) |
| `c/crc.c` | The CRC division in C |
| `crc.wasm` | `crc.c` compiled to WebAssembly |
| `crc_wasm.js` | The same compiled file written as text, so the page works without a server |
| `build.sh` | Compiles `c/crc.c` and makes `crc.wasm` and `crc_wasm.js` |

## How it works

1. The page turns the fields into bits (text uses 8 bits for each character).
2. It adds zeros at the end (as many as the CRC length) and sends the bits to the C code.
3. The C code divides the bits by the generator using modulo-2 division (XOR) and keeps every step.
4. The remainder is the CRC value. The page puts it at the end of the frame.

The frame is: destination address (6 bytes), source address (6 bytes), type (2 bytes), data, CRC.

## Change the C code

If you change `c/crc.c`, run `./build.sh` to make the new `crc.wasm` and `crc_wasm.js`. It needs `clang` with the wasm32 target and `wasm-ld` (part of LLVM). The ready-made files are already in this folder, so you do not need this to run the page.

## Note

The CRC uses plain modulo-2 division, as taught in the lab manual. Real Ethernet also starts CRC-32 with all ones, reverses the bit order and inverts the result, so the CRC-32 value here is not the same as a real Ethernet FCS. The tool leaves out the preamble and the padding of short data to stay simple.

## Test example from the lab manual

Data `1001010` with generator `1011` gives the CRC `111`, so the frame bits are `1001010111`.
