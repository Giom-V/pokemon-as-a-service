#!/bin/bash
cd shared
yarn build
cd ..
yarn build:functions
node gents.js ./shared/src
cd shared
yarn build
cd ..
