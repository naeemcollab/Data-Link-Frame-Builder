// main.js
// Connects the page to the other files: what happens when a button is pressed.
// Needs: validation.js, frame.js, display.js, errors.js, analyzer.js

let currentBuilt = null;     // the frame built on the sender side (from makeFrame)
let currentReceived = null;  // the same frame after the channel, maybe with flipped bits

// Step 1: build the frame (sender side)
function buildFrame() {
  hideError();
  hideSendError();
  $("sendCard").hidden = true;
  $("analyzeCard").hidden = true;
  $("sendResult").hidden = true;
  $("analyzeResult").hidden = true;
  currentBuilt = null;
  currentReceived = null;

  try {
    // 1. read and check the input (throws an error if something is wrong)
    const dest = readAddress($("dest").value, "Destination address");
    const src  = readAddress($("src").value, "Source address");
    const type = readType($("type").value);
    const data = readData($("data").value);
    const generator = readGenerator($("generator").value, $("custom").value);

    // 2. build the frame and calculate the CRC
    const built = makeFrame(dest, src, type, data, generator);
    currentBuilt = built;

    // 3. show it, then unlock the next step
    showFrame(built);
    $("flipPositions").value = "";
    $("sendCard").hidden = false;
  } catch (e) {
    showError(e.message);
  }
}

// Step 2: send the frame through the channel (flip 0 or more bits)
function sendFrame() {
  hideSendError();
  $("analyzeCard").hidden = true;
  $("analyzeResult").hidden = true;
  currentReceived = null;

  try {
    const positions = parsePositions($("flipPositions").value, currentBuilt.frame.length);
    const received = flipBits(currentBuilt.frame, positions);
    currentReceived = received;

    showSend(currentBuilt.frame, received, positions);
    $("analyzeCard").hidden = false;
  } catch (e) {
    showSendError(e.message);
  }
}

// Step 3: analyze the received frame (receiver side)
function analyzeReceivedFrame() {
  const result = analyzeFrame(currentReceived, currentBuilt.generator);
  showAnalysis(result);
}

// Buttons and menus
$("buildBtn").addEventListener("click", buildFrame);
$("generator").addEventListener("change", () => {
  $("customBox").hidden = $("generator").value !== "custom";
});
$("sendBtn").addEventListener("click", sendFrame);
$("analyzeBtn").addEventListener("click", analyzeReceivedFrame);

// Build the example frame when the page opens, so it is not empty
buildFrame();
