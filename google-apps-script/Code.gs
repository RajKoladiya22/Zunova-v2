/**
 * Zunova waitlist backend.
 * Bind this script to the Google Sheet, then deploy it as a Web app.
 *
 * Script properties override these defaults:
 *   NOTIFY_EMAIL    info@zunovacare.com
 *   SPREADSHEET_ID  1Dc2H9uYYSWZb5LFiwYLCezW7DXtuXJ7aO3dlh8qrljE
 */
var DEFAULT_NOTIFY_EMAIL = "info@zunovacare.com";
var DEFAULT_SPREADSHEET_ID = "1Dc2H9uYYSWZb5LFiwYLCezW7DXtuXJ7aO3dlh8qrljE";
var SHEET_NAME = "Waitlist";
var HEADERS = [
  "ID",
  "Date",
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
  "Duplicate",
];
var ROLES = ["taking", "planning", "family", "clinician", "other"];
var STAGES = ["start", "early", "later", "stopped", "na"];
var DIETS = ["veg", "egg", "nonveg"];
var NEEDS = [
  "needProtein",
  "needMeals",
  "needBreakfast",
  "needHydration",
  "needNausea",
  "needDigestion",
  "needSpice",
  "needOffice",
  "needIndian",
  "needStrength",
];
var ROLE_LABELS = {
  taking: "Taking a GLP-1 medicine",
  planning: "Planning to start",
  family: "Supporting someone at home",
  clinician: "A doctor or dietitian",
  other: "Here for everyday nutrition",
};
var STAGE_LABELS = {
  start: "Just started",
  early: "1 to 3 months",
  later: "More than 3 months",
  stopped: "Have stopped",
  na: "Not taking one",
};
var DIET_LABELS = {
  veg: "Vegetarian",
  egg: "Eggetarian",
  nonveg: "Non-vegetarian",
};
var NEED_LABELS = {
  needProtein: "Protein on a small appetite",
  needMeals: "Eating enough at meals",
  needHydration: "Drinking enough water",
  needNausea: "Nausea around food",
  needDigestion: "Constipation or loose stools",
  needIndian: "Indian home food and protein",
  needBreakfast: "Getting through breakfast",
  needSpice: "Spice, fat or heavy plates",
  needOffice: "Office and canteen meals",
  needStrength: "Feeling weaker on smaller meals",
};
var LANG_LABELS = {
  en: "English",
  hi: "Hindi",
  gu: "Gujarati",
  mr: "Marathi",
  pa: "Punjabi",
  ml: "Malayalam",
  ta: "Tamil",
  te: "Telugu",
};

function doGet() {
  return json_({ ok: true, service: "zunova-waitlist" });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  var saved = null;
  var result;
  try {
    var data = parseBody_(e);
    if (data.website) {
      result = json_({ ok: true });
    } else {
      var record = validate_(data);
      if (record.error) {
        result = json_({ ok: false, error: record.error });
      } else {
        var sheet = getSheet_();
        ensureHeaders_(sheet);
        record.duplicate = isDuplicate_(sheet, record.phone) ? "yes" : "no";
        appendRecord_(sheet, record);
        saved = record;
        result = json_({ ok: true, id: record.id });
      }
    }
  } catch (err) {
    console.error(err);
    result = json_({ ok: false, error: "save" });
  } finally {
    lock.releaseLock();
  }
  if (saved) notify_(saved);
  return result;
}

function parseBody_(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (err) {
      return e.parameter || {};
    }
  }
  return (e && e.parameter) || {};
}

function validate_(data) {
  var name = String(data.name || "").trim();
  var phone = String(data.phone || "").trim();
  var email = String(data.email || "").trim();
  var city = String(data.city || "").trim().slice(0, 60);
  var consent = isYes_(data.consent);
  var researchConsent = isYes_(data.researchConsent);
  var lang = Object.prototype.hasOwnProperty.call(LANG_LABELS, String(data.lang))
    ? String(data.lang)
    : "en";

  if (name.length < 2 || name.length > 80) return { error: "name" };
  if (!isPhone_(phone)) return { error: "phone" };
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "email" };
  if (!consent) return { error: "consent" };

  var role = researchConsent ? allow_(data.role, ROLES) : "";
  var stage = researchConsent ? allow_(data.stage, STAGES) : "";
  var diet = researchConsent ? allow_(data.diet, DIETS) : "";
  var needs = researchConsent ? cleanNeeds_(data.needs) : "";
  if ((role || stage || diet || needs) && !researchConsent) return { error: "research" };

  var now = new Date();
  var zone = "Asia/Kolkata";
  return {
    id: Utilities.getUuid(),
    date: Utilities.formatDate(now, zone, "yyyy-MM-dd"),
    timestamp: Utilities.formatDate(now, zone, "yyyy-MM-dd HH:mm:ss"),
    name: name,
    phone: phone,
    city: city,
    email: email,
    role: role,
    stage: stage,
    diet: diet,
    needs: needs,
    consent: "yes",
    researchConsent: researchConsent ? "yes" : "no",
    lang: lang,
    source: "zunova-waitlist",
  };
}

function isYes_(value) {
  return value === true || value === "yes" || value === "true";
}

function isPhone_(phone) {
  return /^\+91[6-9]\d{9}$/.test(phone) || /^\+(?!91)[1-9]\d{7,14}$/.test(phone);
}

function safeText_(v) {
  var t = String(v || "").replace(/[\u0000-\u001f]/g, " ").trim();
  return /^[=+\-@]/.test(t) ? "'" + t : t;
}

function digits_(v) {
  return String(v || "").replace(/\D/g, "");
}

function isDuplicate_(sheet, phone) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return false;
  var lastColumn = Math.max(sheet.getLastColumn(), 1);
  var headers = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];
  var column = -1;
  for (var i = 0; i < headers.length; i++) {
    if (String(headers[i] || "").trim() === "WhatsApp") column = i + 1;
  }
  if (column === -1) return false;
  var target = digits_(phone);
  if (!target) return false;
  var values = sheet.getRange(2, column, lastRow - 1, 1).getValues();
  for (var r = 0; r < values.length; r++) {
    if (digits_(values[r][0]) === target) return true;
  }
  return false;
}

function allow_(value, allowed) {
  var text = String(value || "").trim();
  return allowed.indexOf(text) === -1 ? "" : text;
}

function cleanNeeds_(value) {
  var items = Array.isArray(value) ? value : String(value || "").split(",");
  var cleaned = [];
  for (var i = 0; i < items.length; i++) {
    var item = String(items[i] || "").trim();
    if (NEEDS.indexOf(item) !== -1 && cleaned.indexOf(item) === -1) cleaned.push(item);
  }
  return cleaned.join(", ");
}

function getSheet_() {
  var id =
    PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID") ||
    DEFAULT_SPREADSHEET_ID;
  var ss = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error("sheet");
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  return sheet;
}

function ensureHeaders_(sheet) {
  var lastColumn = Math.max(sheet.getLastColumn(), 1);
  var existing = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];
  var headers = [];
  for (var i = 0; i < existing.length; i++) {
    headers.push(String(existing[i] || "").trim());
  }
  var empty = headers.every(function (header) {
    return !header;
  });
  if (empty) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    return;
  }
  for (var h = 0; h < HEADERS.length; h++) {
    if (headers.indexOf(HEADERS[h]) === -1) {
      headers.push(HEADERS[h]);
      sheet.getRange(1, headers.length).setValue(HEADERS[h]).setFontWeight("bold");
    }
  }
  sheet.setFrozenRows(1);
}

function appendRecord_(sheet, record) {
  var lastColumn = Math.max(sheet.getLastColumn(), HEADERS.length);
  var headers = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];
  var values = {
    ID: record.id,
    Date: record.date,
    Timestamp: record.timestamp,
    Name: safeText_(record.name),
    WhatsApp: safeText_(record.phone),
    City: safeText_(record.city),
    Email: safeText_(record.email),
    Role: label_(ROLE_LABELS, record.role),
    Stage: label_(STAGE_LABELS, record.stage),
    Diet: label_(DIET_LABELS, record.diet),
    Needs: needLabels_(record.needs),
    "Launch consent": record.consent,
    "Research consent": record.researchConsent,
    Language: label_(LANG_LABELS, record.lang) || "English",
    Source: record.source,
    Duplicate: record.duplicate === "yes" ? "yes" : "no",
  };
  var row = [];
  for (var i = 0; i < headers.length; i++) {
    var header = String(headers[i] || "").trim();
    row.push(Object.prototype.hasOwnProperty.call(values, header) ? values[header] : "");
  }
  sheet.appendRow(row);
}

function label_(map, key) {
  return key && map[key] ? map[key] : "";
}

function needLabels_(needs) {
  if (!needs) return "";
  var items = String(needs).split(",");
  var labels = [];
  for (var i = 0; i < items.length; i++) {
    var key = String(items[i] || "").trim();
    if (NEED_LABELS[key]) labels.push(NEED_LABELS[key]);
  }
  return labels.join(", ");
}

function spreadsheetUrl_() {
  var id =
    PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID") ||
    DEFAULT_SPREADSHEET_ID;
  return "https://docs.google.com/spreadsheets/d/" + id;
}

function escapeHtml_(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function mailHtml_(record) {
  var link = spreadsheetUrl_();
  return (
    "<p>New Zunova signup</p>" +
    "<p>ID: " +
    escapeHtml_(record.id) +
    "<br>Saved: " +
    escapeHtml_(record.timestamp) +
    " IST<br>Language: " +
    escapeHtml_(label_(LANG_LABELS, record.lang) || "English") +
    "<br>Source: " +
    escapeHtml_(record.source) +
    "<br>Duplicate: " +
    escapeHtml_(record.duplicate === "yes" ? "yes" : "no") +
    '<br><a href="' +
    escapeHtml_(link) +
    '">Open the spreadsheet</a></p>'
  );
}

function mailText_(record) {
  return [
    "New Zunova signup",
    "ID: " + record.id,
    "Saved: " + record.timestamp + " IST",
    "Language: " + (label_(LANG_LABELS, record.lang) || "English"),
    "Source: " + record.source,
    "Duplicate: " + (record.duplicate === "yes" ? "yes" : "no"),
    spreadsheetUrl_(),
  ].join("\n");
}

function notifyEmails_() {
  var raw = PropertiesService.getScriptProperties().getProperty("NOTIFY_EMAIL") || "";
  if (!String(raw).trim()) raw = DEFAULT_NOTIFY_EMAIL;
  var parts = String(raw).split(/[,;\s]+/);
  var seen = {};
  var emails = [];
  for (var i = 0; i < parts.length; i++) {
    var email = String(parts[i] || "").trim().toLowerCase();
    if (!email || seen[email]) continue;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) continue;
    seen[email] = true;
    emails.push(email);
  }
  return emails.join(",");
}

function notify_(record) {
  try {
    var to = notifyEmails_();
    if (!to) return;
    var recipients = to.split(",").length;
    if (MailApp.getRemainingDailyQuota() < recipients) return;
    MailApp.sendEmail({
      to: to,
      subject: "New Zunova signup",
      body: mailText_(record),
      htmlBody: mailHtml_(record),
    });
  } catch (err) {
    console.error(err);
  }
}

function json_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
