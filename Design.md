# Pokémon of the Week - Evolution V3

This document outlines the design for the third iteration of the automation script for the Pokémon collection game.

## Overview
The V3 script enhances the existing automation by integrating logging, quest tracking, and improved logic for frequent tasks.

## Objectives
1.  **PotwLogger**: centralized logging for all LLM calls (if any) and RPC calls to ensure visibility.
2.  **Quest Tracking**: monitor progress for two key quests: "Auction Pass (Soul Dew)" and "Purification Chambers (Shadowy Aura)".
3.  **Enhanced Automation**:
    -   Combine basic collection, release, and training tasks.
    -   Implement `calculateNetWorth` to help track the Auction Pass requirement.
    -   Correct and optimize `egg_train` logic.

## Key Components

### 1. PotwLogger
A singleton that handles logging with timestamping and parameter serialization.
-   `info(message, params)`
-   `rpc(name, params, response)`: khusus logging for server-side calls.

### 2. QuestTracker
Checks user data against quest requirements from `legendary-quests.ts`.
-   **Auction Pass**:
    -   Check if Professor Sada has been met (`CATCH_CHARM_SV`).
    -   Check for Veluza, Wugtrio, Crabominable.
    -   Check for 9 Water Tera Shards.
    -   Check for Soul Dew.
    -   Check Net Worth (>= 50,000).
-   **Purification Chambers**:
    -   Check for Shadow Pokémon (ribbon '💔').
    -   Check for Trainer Cards.
    -   Check for Ludicolo and Celebi.
    -   Check for 50 Poké Balls.
    -   Check for affectionate Pokémon.

### 3. Loop Logic
Refined `run()` loop that performs:
-   `egg_train` (if applicable).
-   `hatch` and `throw` logic.
-   Periodic `releaseDuplicates`.
-   Status updates for quests.

## Configurable Items
Centrally defined in `scripts/pokemon/config.js` or at the top of the main script:
-   `DRY_RUN`: if true, logs actions instead of calling server.
-   `REFRESH_RATE`: frequency of the loop.
-   `RELEASE_LIST`: list of common Pokémon to auto-release.

## Testing Strategy
-   **Dry-run Mode**: Logs all intended actions without modifying data.
-   **Mock Data**: Can be tested locally using the emulator instructions from `README.md`.
