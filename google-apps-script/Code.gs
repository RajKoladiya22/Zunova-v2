/**
 * Zunova waitlist backend.
 * Bind this script to a Google Sheet, then deploy as a Web app.
 *
 * Script properties:
 *   NOTIFY_EMAIL  Gmail address that should receive each signup
 */
const SHEET_NAME = "Waitlist";
const HEADERS = [
  "Timestamp",
  "Name",
  "WhatsApp",
  "City",
  "Email",
  "Role",
  "Stage",
  "Diet",
  "Needs",
  "Launch consent",
  "Research consent",
  "Language",
  "Source",
];

function doGet() {
  return json_({ ok: true, service: "zunova-waitlist" });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = parseBody_(e);
    if (data.website) return json_({ ok: true });

    const name = String(data.name || "").trim();
    const phone = String(data.phone || "").trim();
    if (name.length < 2 || !phone) {
      return json_({ ok: false, error: "invalid" });
    }

    const sheet = getSheet_();
    sheet.appendRow([
      new Date(),
      name,
      phone,
      String(data.city || ""),
      String(data.email || ""),
      String(data.role || ""),
      String(data.stage || ""),
      String(data.diet || ""),
      String(data.needs || ""),
      String(data.consent || "yes"),
      String(data.researchConsent || "no"),
      String(data.lang || "en"),
      String(data.source || "zunova-waitlist"),
    ]);

    notify_(data);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function parseBody_(e) {
  if (e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (err) {
      return e.parameter || {};
    }
  }
  return e.parameter || {};
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function notify_(data) {
  const to =
    PropertiesService.getScriptProperties().getProperty("NOTIFY_EMAIL") ||
    Session.getActiveUser().getEmail();
  if (!to) return;
  const lines = [
    "New Zunova waitlist signup",
    "",
    "Name: " + (data.name || ""),
    "WhatsApp: " + (data.phone || ""),
    "City: " + (data.city || ""),
    "Email: " + (data.email || ""),
    "Role: " + (data.role || ""),
    "Stage: " + (data.stage || ""),
    "Diet: " + (data.diet || ""),
    "Needs: " + (data.needs || ""),
    "Language: " + (data.lang || "en"),
    "Research consent: " + (data.researchConsent || "no"),
  ];
  MailApp.sendEmail({
    to: to,
    subject: "Zunova waitlist: " + (data.name || "signup"),
    body: lines.join("\n"),
  });
}

function json_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
