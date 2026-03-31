# Pokémon Let's Google
A web-based game for collectors

## Setup
* Install dependencies with `yarn`
* Install Firebase `yarn global add firebase-tools`
* Run emulators: `firebase emulators:start --import=./firestore --export-on-exit`
* Open http://localhost:5000
    * You can browse data at http://localhost:4000
* Run `yarn build:hosting` to update client
* Run `yarn build:functions` to update functions
* Shared data is in `shared/`. Navigate to that directory and run `yarn build` to compile and copy files.

### Testing

#### Copy and paste user data
* In the Chrome developer console, manipulate values locally:

`firebase.firestore().collection...`

To copy your user data to the local emulator, start from production:

`JSON.stringify(document.getElementsByTagName('my-app')[0].userData)`

Copy this response and open the emulator.

`var user = (paste value in-between backticks)`

Then run

`firebase.firestore().collection('users').doc(firebase.auth().getUid()).set(user)`

Your data will now be available locally to manipulate. Other commands can similarly be run to simulate different conditions.

NOTE: This data will persist until the emulator ends. Then, you will need to populate it again.

NOTE: Any changes that occur locally will not be available in production.

### Populate database with dummy data

During debugging, sample data can be quickly inserted into the database.

Run `document.getElementsByTagName('my-app')[0].localDatabasePopulate(docType, key, data)`

Where docType is one of:

* `location` - `/locations/US-MTV`
* `hiddenItem` - `/hiddenItems/<key>` <- `data`

### End emulators forcibly
`lsof -i -P -n | grep cloud-fir`

Then `kill -9` that PID.

## Deploy
* `yarn`
* `yarn start`
* `yarn build` or `yarn build:functions` or `yarn build:hosting`
    * You may need `export NODE_OPTIONS="--max-old-space-size=4096"` first
* `yarn deploy`

## Sync
1. Turn on [the sheets API](https://developers.google.com/sheets/api/quickstart/nodejs)
    1. Download `credentials.json` as `sheets-credentials.json`
1. Create a Service Account Key
    1. Download `<project-id>-hash.json` as `service-key.json`
1. `yarn sync`
    1. You may need to authenticate

## Stats
`yarn stats`

## Mystery Gift
Modify `mysteryGift.js`

`yarn mystery`

## Dowsing
Modify `dowsingAll.js`

`yarn dowse`
`yarn dowse:deploy`

## Automation
-   [Design.md](file:///usr/local/google/home/giom/Code%20workspaces/pokemon-of-the-week/Design.md): Design documentation for the automation scripts.
-   [scripts/pokemon/pokemon_v3.js](file:///usr/local/google/home/giom/Code%20workspaces/pokemon-of-the-week/scripts/pokemon/pokemon_v3.js) (V3): The latest automation script with centralized logging and quest tracking.
-   [scripts/pokemon/config.js](file:///usr/local/google/home/giom/Code%20workspaces/pokemon-of-the-week/scripts/pokemon/config.js): Centralized configuration for the automation scripts.

To run the automation, open the browser console and paste the content of `scripts/pokemon/pokemon_v3.js`.
