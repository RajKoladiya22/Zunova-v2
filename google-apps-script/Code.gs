/**
 * Zunova waitlist backend.
 * Bind this script to the Google Sheet, then deploy it as a Web app.
 *
 * Script properties override these defaults:
 *   NOTIFY_EMAIL    info@zunovacare.com, koladiyaraj22@gmail.com
 *   SPREADSHEET_ID  1Dc2H9uYYSWZb5LFiwYLCezW7DXtuXJ7aO3dlh8qrljE
 */
var DEFAULT_NOTIFY_EMAIL = "info@zunovacare.com, koladiyaraj22@gmail.com";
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
var LANG_LABELS = { en: "English", hi: "Hindi", gu: "Gujarati" };

function doGet() {
  return json_({ ok: true, service: "zunova-waitlist" });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var data = parseBody_(e);
    if (data.website) return json_({ ok: true });

    var record = validate_(data);
    if (record.error) return json_({ ok: false, error: record.error });

    var sheet = getSheet_();
    ensureHeaders_(sheet);
    appendRecord_(sheet, record);
    notify_(record);
    return json_({ ok: true, id: record.id });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: "save" });
  } finally {
    lock.releaseLock();
  }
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
  var lang = data.lang === "hi" || data.lang === "gu" ? data.lang : "en";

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
    Name: record.name,
    WhatsApp: record.phone,
    City: record.city,
    Email: record.email,
    Role: label_(ROLE_LABELS, record.role),
    Stage: label_(STAGE_LABELS, record.stage),
    Diet: label_(DIET_LABELS, record.diet),
    Needs: needLabels_(record.needs),
    "Launch consent": record.consent,
    "Research consent": record.researchConsent,
    Language: label_(LANG_LABELS, record.lang) || "English",
    Source: record.source,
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

function shown_(value) {
  return value ? String(value) : "Not answered";
}

function escapeHtml_(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function rowHtml_(label, value) {
  return (
    '<tr>' +
    '<td class="stack" width="210" valign="top" style="padding:12px 0;border-bottom:1px solid #e7e1e6;font:600 16px/1.4 Arial,Helvetica,sans-serif;color:#005551;">' +
    escapeHtml_(label) +
    "</td>" +
    '<td class="stack" valign="top" style="padding:12px 0;border-bottom:1px solid #e7e1e6;font:400 16px/1.5 Arial,Helvetica,sans-serif;color:#231F20;">' +
    value +
    "</td>" +
    "</tr>"
  );
}

function needRowsHtml_(record, shared) {
  var chosen = String(record.needs || "").split(",");
  var html = "";
  for (var i = 0; i < NEEDS.length; i++) {
    var key = NEEDS[i];
    var picked = false;
    for (var j = 0; j < chosen.length; j++) {
      if (String(chosen[j] || "").trim() === key) picked = true;
    }
    html += rowHtml_(NEED_LABELS[key], shared ? (picked ? "Yes" : "No") : "Not shared");
  }
  return html;
}

function needRowsText_(record, shared) {
  var chosen = String(record.needs || "").split(",");
  var lines = [];
  for (var i = 0; i < NEEDS.length; i++) {
    var key = NEEDS[i];
    var picked = false;
    for (var j = 0; j < chosen.length; j++) {
      if (String(chosen[j] || "").trim() === key) picked = true;
    }
    lines.push(NEED_LABELS[key] + ": " + (shared ? (picked ? "Yes" : "No") : "Not shared"));
  }
  return lines;
}

function mailHtml_(record) {
  var shared = record.researchConsent === "yes";
  var role = shared ? shown_(label_(ROLE_LABELS, record.role)) : "Not shared";
  var stage = shared ? shown_(label_(STAGE_LABELS, record.stage)) : "Not shared";
  var diet = shared ? shown_(label_(DIET_LABELS, record.diet)) : "Not shared";
  var phone = escapeHtml_(record.phone);
  var phoneHref = "https://wa.me/" + String(record.phone || "").replace(/\D/g, "");
  var email = record.email
    ? '<a href="mailto:' + escapeHtml_(record.email) + '" style="color:#00423F;text-decoration:underline;">' + escapeHtml_(record.email) + "</a>"
    : "Not provided";
  var city = record.city ? escapeHtml_(record.city) : "Not provided";
  return (
    '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<title>New Zunova waitlist signup</title>" +
    "<style>body{margin:0;padding:0;background:#F1EDF1;}@media only screen and (max-width:620px){.wrap{width:100%!important;}.pad{padding-left:18px!important;padding-right:18px!important;}.stack{display:block!important;width:100%!important;padding-bottom:4px!important;}}</style>" +
    "</head><body style=\"margin:0;padding:0;background:#F1EDF1;\">" +
    '<div style="display:none;max-height:0;overflow:hidden;">New waitlist signup from ' +
    escapeHtml_(record.name) +
    "</div>" +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F1EDF1;">' +
    '<tr><td align="center" style="padding:24px 12px;">' +
    '<table role="presentation" class="wrap" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:20px;">' +
    '<tr><td class="pad" style="padding:28px 32px;background:#00423F;">' +
    '<p style="margin:0;font:600 13px/1.4 Arial,Helvetica,sans-serif;letter-spacing:0.08em;color:#CBBCD2;">ZUNOVA WAITLIST</p>' +
    '<h1 style="margin:8px 0 0;font:600 28px/1.2 Arial,Helvetica,sans-serif;color:#ffffff;">New signup</h1>' +
    '<p style="margin:8px 0 0;font:400 16px/1.5 Arial,Helvetica,sans-serif;color:#F1EDF1;">' +
    escapeHtml_(record.name) +
    " joined on " +
    escapeHtml_(record.date) +
    ".</p></td></tr>" +
    '<tr><td class="pad" style="padding:8px 32px 4px;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' +
    rowHtml_("Name", escapeHtml_(record.name)) +
    rowHtml_("WhatsApp", '<a href="' + phoneHref + '" style="color:#00423F;text-decoration:underline;">' + phone + "</a>") +
    rowHtml_("City", city) +
    rowHtml_("Email", email) +
    rowHtml_("Language", escapeHtml_(label_(LANG_LABELS, record.lang) || "English")) +
    rowHtml_("Launch consent", "Yes") +
    "</table></td></tr>" +
    '<tr><td class="pad" style="padding:20px 32px 8px;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F1EDF1;border-radius:16px;">' +
    '<tr><td style="padding:20px 18px 8px;">' +
    '<p style="margin:0;font:600 13px/1.4 Arial,Helvetica,sans-serif;letter-spacing:0.06em;color:#A14C77;">HELP US PLAN THE RANGE</p>' +
    '<p style="margin:6px 0 0;font:400 16px/1.5 Arial,Helvetica,sans-serif;color:#231F20;">' +
    (shared ? "Each optional question is listed below." : "This person did not share the optional answers.") +
    "</p>" +
    "</td></tr>" +
    '<tr><td style="padding:0 18px 16px;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' +
    rowHtml_("I am", escapeHtml_(role)) +
    rowHtml_("Where I am now", escapeHtml_(stage)) +
    rowHtml_("Usual food", escapeHtml_(diet)) +
    (shared ? "" : rowHtml_("What is hardest right now", "Not shared")) +
    (shared ? needRowsHtml_(record, shared) : "") +
    rowHtml_("Research consent", shared ? "Yes" : "No") +
    "</table></td></tr></table></td></tr>" +
    '<tr><td class="pad" style="padding:16px 32px 28px;">' +
    '<p style="margin:0;font:400 14px/1.5 Arial,Helvetica,sans-serif;color:#4a4446;">ID ' +
    escapeHtml_(record.id) +
    "<br>Saved " +
    escapeHtml_(record.timestamp) +
    " IST<br>Source " +
    escapeHtml_(record.source) +
    "</p></td></tr></table></td></tr></table></body></html>"
  );
}

function mailText_(record) {
  var shared = record.researchConsent === "yes";
  return [
    "New Zunova waitlist signup",
    "",
    "Name: " + record.name,
    "WhatsApp: " + record.phone,
    "City: " + (record.city || "Not provided"),
    "Email: " + (record.email || "Not provided"),
    "Language: " + (label_(LANG_LABELS, record.lang) || "English"),
    "Launch consent: yes",
    "",
    "Help us plan the range",
    "I am: " + (shared ? shown_(label_(ROLE_LABELS, record.role)) : "Not shared"),
    "Where I am now: " + (shared ? shown_(label_(STAGE_LABELS, record.stage)) : "Not shared"),
    "Usual food: " + (shared ? shown_(label_(DIET_LABELS, record.diet)) : "Not shared"),
    "What is hardest right now:",
  ].concat(needRowsText_(record, shared)).concat([
    "Research consent: " + (shared ? "yes" : "no"),
    "",
    "ID: " + record.id,
    "Date: " + record.date,
    "Saved: " + record.timestamp + " IST",
    "Source: " + record.source,
  ]).join("\n");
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
    var message = {
      to: to,
      subject: "Zunova waitlist: " + record.name,
      body: mailText_(record),
      htmlBody: mailHtml_(record),
    };
    if (record.email) message.replyTo = record.email;
    MailApp.sendEmail(message);
  } catch (err) {
    console.error(err);
  }
}

function json_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
