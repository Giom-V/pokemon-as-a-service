#!/bin/bash
cd shared
yarn build
cd ..
yarn build:functions
node gen-type-item.js > shared/src/type-item.ts
node gen-type-movemeta.js > shared/src/type-move-meta.ts
node gen-type-pkmn.js > shared/src/type-pokemon.ts
node gen-encounter-map.js > shared/src/encounter-map.ts
cd shared
yarn build
cd ..
