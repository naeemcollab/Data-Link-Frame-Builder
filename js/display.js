// display.js
// Shows things on the page: the colored frame, the hex line, the steps and the error message.
// Needs: helpers.js (bitsToHex)

// Short name to find an element by its id
const $ = id => document.getElementById(id);

const FIELD_NAMES = {
  dest: "Destination (6 bytes)",
  src: "Source (6 bytes)",
  type: "Type (2 bytes)",
  data: "Data",
  fcs: "CRC / FCS"
};

// One colored box: the field name on top, the value below
function fieldBox(key, value) {
  return '<span class="field ' + key + '"><span class="name">' + FIELD_NAMES[key] +
         '</span><span class="value">' + value + "</span></span>";
}

// Binary boxes (a space after every 8 bits)
function bitsHtml(frame, fields) {
  return fields.map(f => {
    const part = frame.slice(f.start, f.end).match(/.{1,8}/g).join(" ");
    return fieldBox(f.key, part);
  }).join(" ");
}

// Hex boxes: a name on top, the hex below (only for fields that are a whole number of hex digits)
function hexHtml(frame, fields) {
  return fields.map(f => {
    const part = frame.slice(f.start, f.end);
    let text = "n/a";
    if (part.length % 4 === 0) {
      text = bitsToHex(part);
      if (part.length % 8 === 0) text = text.match(/.{2}/g).join(" ");
    }
    return fieldBox(f.key, text);
  }).join(" ");
}

// Show a built frame (the object that makeFrame gives back)
function showFrame(built) {
  $("bitsView").innerHTML = bitsHtml(built.frame, built.fields);
  $("hexView").innerHTML = hexHtml(built.frame, built.fields);
  $("fcsInfo").textContent = "CRC value (FCS) = " + built.remainder + "  (" + built.r +
                             " bits). Frame length = " + built.frame.length + " bits.";
  $("frameCard").hidden = false;
}

function showError(message) {
  $("buildError").textContent = message;
  $("buildError").hidden = false;
}

function hideError() {
  $("buildError").hidden = true;
}

// Bits with a space after every 8 bits, and the flipped positions marked red.
// positions is a list of bit indexes (0-based, left to right).
function bitsHtmlFlagged(frame, positions) {
  const flagged = new Set(positions);
  let html = "";
  for (let i = 0; i < frame.length; i++) {
    if (i > 0 && i % 8 === 0) html += " ";
    const bit = frame[i];
    html += flagged.has(i) ? '<span class="flip">' + bit + "</span>" : bit;
  }
  return html;
}

// Show the sent frame and the received frame (after bits were flipped).
function showSend(sent, received, positions) {
  $("sentBits").innerHTML = bitsHtmlFlagged(sent, []);
  $("receivedBits").innerHTML = bitsHtmlFlagged(received, positions);
  $("sendResult").hidden = false;
}

function showSendError(message) {
  $("sendError").textContent = message;
  $("sendError").hidden = false;
}

function hideSendError() {
  $("sendError").hidden = true;
}

// Show the analyzer result: the received frame split into labeled fields,
// the CRC check remainder, and a PASS / FAIL badge.
function showAnalysis(result) {
  $("analyzeBitsView").innerHTML = bitsHtml(result.frame, result.fields);
  $("analyzeHexView").innerHTML = hexHtml(result.frame, result.fields);
  $("analyzeRemainderInfo").textContent =
    "Remainder after dividing the received frame = " + result.remainder;

  const badge = $("resultBadge");
  if (result.pass) {
    badge.textContent = "PASS - no error detected";
    badge.className = "result-badge pass";
  } else {
    badge.textContent = "FAIL - error detected";
    badge.className = "result-badge fail";
  }
  $("analyzeResult").hidden = false;
}
