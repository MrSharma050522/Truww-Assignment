const { google } = require('googleapis');
const path = require('path');
const fs = require('fs');

const SERVICE_ACCOUNT_FILE = path.join(__dirname, 'service-account.json');

// Spreadsheet details
const SPREADSHEET_ID = '1ohb09wXcnq7edjCP5WhUKj8qAgcxX3d9_YjfjBmm3V8';
const RANGE = 'Class Data';

async function main() {
  try {
    const fileExists = fs.existsSync(SERVICE_ACCOUNT_FILE);

    if (!fileExists) {
      throw new Error(
        'Service account file not found.'
      );
    }

    // Authenticate
    const auth = new google.auth.GoogleAuth({
      keyFile: SERVICE_ACCOUNT_FILE,
      scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });

    const client = await auth.getClient();

    const sheets = google.sheets({ version: 'v4', auth: client });

    // Fetch data
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: RANGE,
    });

    const rows = response.data.values;

    if (!rows || rows.length === 0) {
      console.log('No data found.');
      return;
    }

    rows.forEach((row, index) => {
      console.log(`Row ${index + 1}:`, row);
    });

  } catch (error) {
    console.error('\n Error:', error.message);
  }
}

main();