# Data Link Layer Frame Builder and Analyzer

CSE 312 Data Communication Lab project, Green University of Bangladesh.
Naeem Islam, ID 242002069, Section 242_D1.

A web tool that builds a data link layer frame, adds a CRC value (the frame check sequence), simulates sending it over a channel that may flip bits, and then analyzes the received frame to say whether it arrived without errors. It is plain HTML, CSS and JavaScript, with the code split into files by job.

## Why this project

On a wired network such as Ethernet, data travels inside frames, and every frame ends with a CRC value. If a bit changes on the way, the receiver finds that the CRC does not match and drops the frame. Switches and network cards show these as "CRC errors" or "FCS errors". This tool shows what is inside a frame, how the CRC is made, and how the receiver uses it to catch errors.

## Status: done

- Frame builder with destination address, source address, type and data
- Text to binary and hex view, with a color for each field
- CRC generators: CRC-8, CRC-16 (CCITT), CRC-32 and a custom generator
- CRC generation (FCS): modulo-2 division, with the remainder shown as the CRC value
- Messages for wrong input (bad address, empty data, bad bit positions, and so on)
- Error injection: flip one or more bits in the frame to simulate a noisy channel
- Frame analyzer: splits the received frame into its labeled fields
- CRC check: PASS or FAIL, by dividing the whole received frame by the generator

## How to run

Download or clone the folder and double-click `index.html`. It works offline in Chrome or Firefox. No server and no installation are needed.

1. Fill in the fields and click **Build Frame**.
2. In "Send the frame", optionally type bit positions to flip (e.g. `3,40,101`), then click **Send Frame**.
3. Click **Analyze Frame** to see the fields and the PASS / FAIL result.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The page: the three steps (build, send, analyze) |
| `css/style.css` | Colors, fonts and layout |
| `js/helpers.js` | Changes data between bytes, hex and bits |
| `js/generators.js` | The CRC generators (CRC-8, CRC-16, CRC-32) |
| `js/crc.js` | The CRC division (modulo-2) |
| `js/validation.js` | Reads and checks what the user typed when building a frame |
| `js/frame.js` | Builds the frame: joins the fields, adds the CRC, and splits a frame into fields |
| `js/errors.js` | The channel: flips bits at the positions the user gives |
| `js/analyzer.js` | The receiver: checks the CRC of a received frame |
| `js/display.js` | Shows the colored frame, hex, sent/received bits and the PASS/FAIL badge |
| `js/main.js` | Connects the three buttons to the other files |

The JavaScript files are loaded in this order in `index.html`, because a file can only use functions from the files before it.

## How it works

**1. Build (sender side)**
1. `validation.js` turns the fields into bits (text uses 8 bits for each character) and checks them.
2. `frame.js` joins the fields and adds zeros at the end (as many as the CRC length).
3. `crc.js` divides the bits by the generator using modulo-2 division (XOR).
4. The remainder is the CRC value. `frame.js` puts it at the end of the frame, in place of the zeros.

**2. Send (the channel)**
5. `errors.js` reads the bit positions the user typed and flips those bits in the frame, giving the "received" frame. With no positions, the received frame is identical to the sent one.

**3. Analyze (receiver side)**
6. `analyzer.js` divides the *whole* received frame (data plus the CRC that came with it) by the same generator.
7. If the remainder is all zeros, nothing was detected wrong: **PASS**. If not, an error was detected: **FAIL**.
8. `frame.js`'s field positions are reused to split the received frame into destination, source, type, data and CRC, so the analyzer can label each one.

The frame is: destination address (6 bytes), source address (6 bytes), type (2 bytes), data, CRC.

## Note

The CRC uses plain modulo-2 division, as taught in the lab manual. Real Ethernet also starts CRC-32 with all ones, reverses the bit order and inverts the result, so the CRC-32 value here is not the same as a real Ethernet FCS. The tool leaves out the preamble and the padding of short data to stay simple. These extra steps are not part of the project's required features.

A CRC with r check bits always detects every single-bit error and every burst error up to r bits long; it can occasionally miss a longer burst or a very specific pattern of several flipped bits. Flipping just one bit will therefore always show FAIL.

## Test example from the lab manual

Data `1001010` with generator `1011` gives the CRC `111`, so the frame bits are `1001010111`.
You can check it in the browser console: `crcDivide("1001010000","1011").remainder`
