/**
 * TAMID at Columbia: application receiver.
 *
 * Saves every application from the website into a Google Sheet, and each
 * resume PDF into a Google Drive folder. Interest-list sign-ups go to their
 * own tab. Set up once per chapter account; see README → "Applications".
 *
 * 1. Create a Google Sheet in the chapter's Drive. Extensions → Apps Script.
 * 2. Paste this file in, set RESUME_FOLDER_ID below, and save.
 * 3. Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone.
 * 4. Copy the web app URL into src/data/settings.json → recruitment.applicationEndpoint.
 */

// The ID at the end of the Drive folder's URL (drive.google.com/drive/folders/<ID>).
const RESUME_FOLDER_ID = 'REPLACE_WITH_FOLDER_ID';

// Column order in the "Applications" tab. Keep the short-answer ids in sync
// with src/data/application.json (they become "Q: why", "Q: experience", ...).
const BASE_COLUMNS = [
  'Submitted', 'Name', 'Email', 'School', 'Class year', 'Major', 'Track',
  'LinkedIn', 'Heard from', 'Resume',
];

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    if (body.type === 'interest') {
      const sheet = getSheet_(ss, 'Interest list', ['Submitted', 'Name', 'Email', 'Class year']);
      sheet.appendRow([new Date(body.submittedAt), body.name, body.email, body.year]);
      return json_({ ok: true });
    }

    const answers = body.answers || {};
    const answerIds = Object.keys(answers);
    const headers = BASE_COLUMNS.concat(answerIds.map((id) => 'Q: ' + id));
    const sheet = getSheet_(ss, 'Applications', headers);

    let resumeUrl = '';
    if (body.resume && body.resume.data) {
      const blob = Utilities.newBlob(
        Utilities.base64Decode(body.resume.data),
        body.resume.mimeType || 'application/pdf',
        (body.name || 'Applicant') + ' - Resume.pdf'
      );
      const file = DriveApp.getFolderById(RESUME_FOLDER_ID).createFile(blob);
      resumeUrl = file.getUrl();
    }

    // Write values by header name so reordering columns in the sheet is safe.
    const current = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const values = {
      'Submitted': new Date(body.submittedAt),
      'Name': body.name, 'Email': body.email, 'School': body.school,
      'Class year': body.year, 'Major': body.major, 'Track': body.track,
      'LinkedIn': body.linkedin || '', 'Heard from': body.heardFrom || '',
      'Resume': resumeUrl,
    };
    answerIds.forEach((id) => { values['Q: ' + id] = answers[id]; });
    sheet.appendRow(current.map((h) => (h in values ? values[h] : '')));

    if (body.email) {
      MailApp.sendEmail(body.email, 'We received your TAMID at Columbia application',
        'Hi ' + (body.name || '') + ',\n\nThanks for applying to TAMID at Columbia. ' +
        'We will be in touch about next steps.\n\nTAMID at Columbia');
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function getSheet_(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    return sheet;
  }
  // Add any new question columns at the end without touching existing ones.
  const current = sheet.getRange(1, 1, 1, Math.max(1, sheet.getLastColumn())).getValues()[0];
  headers.filter((h) => current.indexOf(h) === -1).forEach((h) => {
    sheet.getRange(1, sheet.getLastColumn() + 1).setValue(h);
  });
  return sheet;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
