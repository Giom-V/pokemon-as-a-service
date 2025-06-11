#!/bin/bash
cd shared
npm run build
cd ..
npm run build:functions
./node_modules/.bin/gents ./shared/src/gen
cd shared
npm run build
cd ..
cp -r images client/src/assets/