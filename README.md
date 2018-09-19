# Pokemon Let's Google
A web-based game for collectors

## Setup
* `npm install`
* `npm start`

## Sync
1. Turn on [the sheets API](https://developers.google.com/sheets/api/quickstart/nodejs)
    1. Download `credentials.json` as `sheets-credentials.json`
1. Create a Service Account Key
    1. Download `<project-id>-hash.json` as `service-key.json`
1. `npm run sync`
    1. You may need to authenticate