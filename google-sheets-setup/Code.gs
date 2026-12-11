/**
 * LIRISHA / One Nine — Contact & Enquiry Form -> Google Sheet + Owner Email Alert
 *
 * Instructions:
 * 1. Create a Google Sheet in YOUR Google account (so you are the sole owner).
 * 2. Open Extensions -> Apps Script, delete any starter code, and paste this file.
 * 3. (Optional) Set WEBHOOK_SECRET below to match GOOGLE_SHEET_WEBHOOK_SECRET in your app.
 * 4. Run `testSetup` once from the Apps Script toolbar to grant permissions and verify.
 * 5. Click Deploy -> New deployment -> Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 6. Copy the Web App URL into GOOGLE_SHEET_WEBHOOK_URL in your Next.js environment.
 */

var CONFIG = {
  SHEET_NAME: "Contact Submissions",
  // Automatically sends an alert + copy to the Google account that owns this sheet
  NOTIFY_SHEET_OWNER: true,
  // Extra email address(es) to receive the exact same alert (comma-separated)
  ADDITIONAL_ALERT_EMAILS: "info@onenineimageservices.com",
  // Optional extra override (comma-separated). Any valid emails listed here are also included.
  OWNER_EMAIL: "",
  // Optional shared secret. If set, must match GOOGLE_SHEET_WEBHOOK_SECRET in web/.env.local
  WEBHOOK_SECRET: "",
  BRAND_NAME: "One Nine (LIRISHA)",
};

var HEADERS = [
  "Submission ID",
  "Submitted At",
  "Form Source",
  "Full Name",
  "Work Email",
  "Phone Number",
  "Editing Category / Service",
  "Project Details / Instructions",
  "Attached Files",
  "Communication Consent",
  "Page URL",
];

function doGet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  return jsonResponse_({
    ok: true,
    service: "Contact Sheet Webhook",
    version: "v2",
    sheetName: CONFIG.SHEET_NAME,
    alertRecipients: getAlertRecipients_(ss),
  });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);

    var raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    var payload = JSON.parse(raw);

    if (CONFIG.WEBHOOK_SECRET && payload.secret !== CONFIG.WEBHOOK_SECRET) {
      return jsonResponse_({ ok: false, error: "Unauthorized webhook secret." });
    }

    var result = saveSubmissionAndNotify_(payload);
    return jsonResponse_({
      ok: true,
      submissionId: result.submissionId,
      rowNumber: result.rowNumber,
      notifiedEmails: result.notifiedEmails,
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: err && err.message ? err.message : String(err),
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (_ignored) {}
  }
}

/**
 * Run this once inside the Apps Script editor to authorize Sheets + Gmail/MailApp
 * and verify that a test row + owner email alert work end-to-end.
 */
function testSetup() {
  // Cache the owner's email while running interactively in the Apps Script editor
  try {
    var activeEmail = (Session.getActiveUser().getEmail() || Session.getEffectiveUser().getEmail() || "").trim();
    if (activeEmail) {
      PropertiesService.getScriptProperties().setProperty("CACHED_OWNER_EMAIL", activeEmail);
    }
  } catch (_ignored) {}

  var result = saveSubmissionAndNotify_({
    submissionId: "TEST-" + new Date().getTime(),
    submittedAt: new Date().toISOString(),
    source: "Apps Script Setup Test",
    fullName: "Test Lead",
    email: "test-lead@example.com",
    phone: "+1 (555) 010-9999",
    service: "Real Estate HDR",
    description: "Testing Google Sheet storage and owner email alert.",
    attachments: "None",
    consentSms: "Yes",
    pageUrl: "https://example.com/contact-us",
  });
  Logger.log("Setup test succeeded: " + JSON.stringify(result));
}

function saveSubmissionAndNotify_(payload) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = getOrCreateSheet_(ss);

  var tz = ss.getSpreadsheetTimeZone() || "Asia/Kolkata";
  var submittedDate = payload.submittedAt ? new Date(payload.submittedAt) : new Date();
  if (isNaN(submittedDate.getTime())) {
    submittedDate = new Date();
  }
  var formattedTime = Utilities.formatDate(submittedDate, tz, "yyyy-MM-dd HH:mm:ss z");

  var submissionId = String(payload.submissionId || ("INQ-" + new Date().getTime()));
  var source = String(payload.source || "Contact Us Page");
  var fullName = String(payload.fullName || "");
  var email = String(payload.email || "");
  var phone = String(payload.phone || "");
  var service = String(payload.service || "General Enquiry");
  var description = String(payload.description || "");
  var attachments = String(payload.attachments || "None");
  var consentSms = String(payload.consentSms || "Not Applicable");
  var pageUrl = String(payload.pageUrl || "");

  var rowValues = [
    submissionId,
    formattedTime,
    source,
    fullName,
    email,
    phone,
    service,
    description,
    attachments,
    consentSms,
    pageUrl,
  ];

  var nextRow = sheet.getLastRow() + 1;
  var targetRange = sheet.getRange(nextRow, 1, 1, HEADERS.length);
  // Format as plain text first so phone numbers starting with '+' never become formulas
  targetRange.setNumberFormat("@");
  targetRange.setValues([rowValues]);
  targetRange.setVerticalAlignment("top");
  targetRange.setWrap(true);

  SpreadsheetApp.flush();

  var recipients = getAlertRecipients_(ss);
  if (recipients.length > 0) {
    sendOwnerAlertEmail_(ss, sheet, recipients.join(", "), {
      submissionId: submissionId,
      formattedTime: formattedTime,
      source: source,
      fullName: fullName,
      email: email,
      phone: phone,
      service: service,
      description: description,
      attachments: attachments,
      consentSms: consentSms,
      pageUrl: pageUrl,
      rowNumber: nextRow,
    });
  }

  return {
    submissionId: submissionId,
    rowNumber: nextRow,
    notifiedEmails: recipients,
  };
}

function getOrCreateSheet_(ss) {
  var sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setValues([HEADERS]);
    headerRange.setBackground("#331638");
    headerRange.setFontColor("#FFFFFF");
    headerRange.setFontWeight("bold");
    headerRange.setVerticalAlignment("middle");
    sheet.setRowHeight(1, 34);
    sheet.setFrozenRows(1);

    var widths = [160, 175, 160, 170, 210, 150, 200, 320, 240, 150, 240];
    for (var i = 0; i < widths.length; i++) {
      sheet.setColumnWidth(i + 1, widths[i]);
    }
  }

  return sheet;
}

function getSheetOwnerEmail_(ss) {
  try {
    var owner = ss.getOwner();
    if (owner && owner.getEmail()) {
      return owner.getEmail().trim();
    }
  } catch (_ignored) {}
  try {
    var eff = (Session.getEffectiveUser().getEmail() || "").trim();
    if (eff) return eff;
  } catch (_ignored2) {}
  try {
    var act = (Session.getActiveUser().getEmail() || "").trim();
    if (act) return act;
  } catch (_ignored3) {}
  try {
    return (PropertiesService.getScriptProperties().getProperty("CACHED_OWNER_EMAIL") || "").trim();
  } catch (_ignored4) {
    return "";
  }
}

function getAlertRecipients_(ss) {
  var rawCandidates = [];

  if (CONFIG.NOTIFY_SHEET_OWNER) {
    var sheetOwner = getSheetOwnerEmail_(ss);
    if (sheetOwner) rawCandidates.push(sheetOwner);
  }

  if (CONFIG.ADDITIONAL_ALERT_EMAILS) {
    rawCandidates = rawCandidates.concat(String(CONFIG.ADDITIONAL_ALERT_EMAILS).split(","));
  }

  if (CONFIG.OWNER_EMAIL) {
    rawCandidates = rawCandidates.concat(String(CONFIG.OWNER_EMAIL).split(","));
  }

  var seen = {};
  var recipients = [];
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  for (var i = 0; i < rawCandidates.length; i++) {
    var candidate = String(rawCandidates[i] || "").trim();
    var lower = candidate.toLowerCase();
    if (candidate && emailPattern.test(candidate) && !seen[lower]) {
      seen[lower] = true;
      recipients.push(candidate);
    }
  }

  return recipients;
}

function sendOwnerAlertEmail_(ss, sheet, recipientList, record) {
  var sheetUrl = ss.getUrl() + "#gid=" + sheet.getSheetId();
  var subject =
    "[" +
    CONFIG.BRAND_NAME +
    "] New Form Record: " +
    (record.fullName || "New Lead") +
    " (" +
    record.submissionId +
    ")";

  var plainBody = [
    "A new form submission has been saved to your Google Sheet.",
    "",
    "Open Sheet: " + sheetUrl,
    "Row #" + record.rowNumber + " | Reference ID: " + record.submissionId,
    "",
    "--- Submitted Details ---",
    "Submitted At: " + record.formattedTime,
    "Form Source: " + record.source,
    "Full Name: " + record.fullName,
    "Work Email: " + record.email,
    "Phone Number: " + record.phone,
    "Editing Category / Service: " + record.service,
    "Project Details / Instructions: " + record.description,
    "Attached Files: " + record.attachments,
    "Communication Consent: " + record.consentSms,
    "Page URL: " + record.pageUrl,
  ].join("\n");

  var htmlBody =
    '<div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;color:#1B0B1E;border:1px solid #E2DAE6;border-radius:12px;overflow:hidden;">' +
    '  <div style="background:#331638;color:#FFFFFF;padding:20px 24px;">' +
    '    <div style="font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#E9D5FF;font-weight:bold;">New Sheet Record Alert</div>' +
    '    <h2 style="margin:6px 0 0;font-size:20px;">' + escapeHtml_(record.fullName || "New Inquiry") + " submitted a form</h2>" +
    "  </div>" +
    '  <div style="padding:22px 24px;background:#FFFFFF;">' +
    '    <p style="margin:0 0 16px;font-size:14px;line-height:1.5;color:#493B4E;">' +
    "      A new record has been stored in <strong>" + escapeHtml_(ss.getName()) + "</strong> (tab: <strong>" + escapeHtml_(sheet.getName()) + "</strong>, Row #" + record.rowNumber + ")." +
    "    </p>" +
    '    <p style="margin:0 0 22px;">' +
    '      <a href="' + escapeHtml_(sheetUrl) + '" style="display:inline-block;background:#331638;color:#FFFFFF;text-decoration:none;font-weight:bold;font-size:13px;padding:11px 18px;border-radius:8px;">Open Google Sheet &amp; Check Record</a>' +
    "    </p>" +
    '    <table style="width:100%;border-collapse:collapse;font-size:13px;">' +
    buildHtmlRow_("Submission ID", record.submissionId) +
    buildHtmlRow_("Submitted At", record.formattedTime) +
    buildHtmlRow_("Form Source", record.source) +
    buildHtmlRow_("Full Name", record.fullName) +
    buildHtmlRow_("Work Email", record.email) +
    buildHtmlRow_("Phone Number", record.phone) +
    buildHtmlRow_("Editing Category / Service", record.service) +
    buildHtmlRow_("Project Details / Instructions", record.description) +
    buildHtmlRow_("Attached Files", record.attachments) +
    buildHtmlRow_("Communication Consent", record.consentSms) +
    buildHtmlRow_("Page URL", record.pageUrl) +
    "    </table>" +
    "  </div>" +
    '  <div style="background:#FAF8FB;padding:12px 24px;font-size:11px;color:#7E6E85;border-top:1px solid #E2DAE6;">' +
    "    Sent automatically to: " + escapeHtml_(recipientList) + ". Hit Reply to respond directly to " + escapeHtml_(record.email || "the sender") + "." +
    "  </div>" +
    "</div>";

  var emailOptions = {
    to: recipientList,
    subject: subject,
    body: plainBody,
    htmlBody: htmlBody,
  };

  if (record.email && record.email.indexOf("@") !== -1) {
    emailOptions.replyTo = record.email;
  }

  MailApp.sendEmail(emailOptions);
}

function buildHtmlRow_(label, value) {
  return (
    "<tr>" +
    '<td style="padding:8px 10px;border:1px solid #E2DAE6;background:#FAF8FB;font-weight:bold;width:36%;vertical-align:top;color:#331638;">' +
    escapeHtml_(label) +
    "</td>" +
    '<td style="padding:8px 10px;border:1px solid #E2DAE6;vertical-align:top;color:#1B0B1E;white-space:pre-wrap;word-break:break-word;">' +
    escapeHtml_(value || "-") +
    "</td>" +
    "</tr>"
  );
}

function escapeHtml_(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
