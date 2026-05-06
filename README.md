# Google Sheets API Script

This is a Node.js script that connects to the Google Sheets API and reads data from a specified private spreadsheet, printing the raw rows to the console.

## Prerequisites

- **Node.js**: Ensure you have Node.js installed (v14 or later is recommended).
- **Service Account Credentials**: You will need a service account JSON file that has access to the target Google Sheet.

## Installation

1. Install the required dependencies:

```bash
npm install
```

## Setup

1. Place your service account JSON file in the same directory as this script and name it `credentials.json`.
   - The script expects the file to be located at `./credentials.json`.
   - Make sure this service account has been granted "Viewer" access to the target Google Sheet (`1ohb09wXcnq7edjCP5WhUKj8qAgcxX3d9_YjfjBmm3V8`).

## Usage

To run the script, simply execute:

```bash
npm start
```
*(Alternatively, you can run `node index.js` directly)*

### Output
The script will authenticate, dynamically determine the name of the first sheet in the document, fetch all rows (A:Z) from that sheet, and print them to the console in their raw array format.
