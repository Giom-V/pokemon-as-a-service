/**
 * Centralized configuration for the Pokémon automation.
 */
module.exports = {
  DRY_RUN: false,
  REFRESH_RATE: 5000, // ms
  RELEASE_LIST: [
    'potw-010', // Caterpie
    'potw-011', // Metapod
    'potw-013', // Weedle
    'potw-014', // Kakuna
    'potw-016', // Pidgey
    'potw-017', // Pidgeotto
    'potw-019', // Rattata
    'potw-020', // Raticate
  ],
  QUESTS: [
    'Auction Pass (Soul Dew)',
    'Purification Chambers (Shadowy Aura)',
  ],
  MODEL_NAME: 'gemini-2.0-flash-exp', // Configurable if used for analysis
};
