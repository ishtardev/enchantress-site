/**
 * ENCHANTRESS — order receiver
 * Saves each website order in your Google Sheet and notifies you.
 * Setup: see README.md, step 1.
 */

// 1) Your email for order notifications ("" = no email)
const NOTIFY_EMAIL = "you@example.com";

// 2) Optional phone notifications with Telegram ("" = off). See README.
const TELEGRAM_TOKEN = "";
const TELEGRAM_CHAT_ID = "";

const SHEET_NAME = "Orders";

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.website) return reply({ ok: true }); // spam bot

    const sheet = getSheet();
    const items = (d.items || []).map(function (i) { return i.qty + " x " + i.name; }).join(", ");
    sheet.appendRow([
      new Date(),
      safe(d.orderId),
      safe(d.name),
      "'" + String(d.phone || ""),
      safe(d.city),
      safe(d.address),
      safe(items),
      Number(d.total) || 0,
      safe(d.source),
      "New"
    ]);

    const msg =
      "New order " + d.orderId + "\n\n" +
      "Name: " + d.name + "\n" +
      "Phone: " + d.phone + "\n" +
      "City: " + d.city + "\n" +
      "Address: " + d.address + "\n\n" +
      "Items: " + items + "\n" +
      "Total: " + d.total + " dh (cash on delivery)\n" +
      "From: " + d.source;

    if (NOTIFY_EMAIL) MailApp.sendEmail(NOTIFY_EMAIL, "New Enchantress order " + d.orderId, msg);
    if (TELEGRAM_TOKEN && TELEGRAM_CHAT_ID) {
      UrlFetchApp.fetch("https://api.telegram.org/bot" + TELEGRAM_TOKEN + "/sendMessage", {
        method: "post",
        payload: { chat_id: TELEGRAM_CHAT_ID, text: msg },
        muteHttpExceptions: true
      });
    }
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Date", "Order #", "Name", "Phone", "City", "Address", "Items", "Total (dh)", "Source", "Status"]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Stops text starting with = + - @ from being read as a spreadsheet formula.
function safe(v) {
  const s = String(v == null ? "" : v).slice(0, 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Run this once from the editor to check that emails work.
function testOrder() {
  doPost({ postData: { contents: JSON.stringify({
    orderId: "EN-TEST", name: "Test", phone: "0600000000", city: "Tétouan", address: "Test address",
    items: [{ name: "Test mist", qty: 1 }], total: 0, source: "test"
  }) } });
}
