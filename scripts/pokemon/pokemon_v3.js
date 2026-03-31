/**
 * Potw Automation V3
 * 
 * Features:
 * - Centralized logging for RPC calls.
 * - Quest tracking for Auction Pass and Purification Chambers.
 * - Optimized egg training and collection loop.
 * - Dry-run mode for testing.
 */

(async () => {
  const config = {
    DRY_RUN: false,
    REFRESH_RATE: 5000,
    RELEASE_LIST: ['potw-010', 'potw-011', 'potw-013', 'potw-014'],
  };

  /**
   * Centralized Logging
   */
  const PotwLogger = {
    info: (msg, params = {}) => {
      console.log(`[Potw-Info] ${new Date().toLocaleTimeString()}: ${msg}`, params);
    },
    rpc: (name, params, response) => {
      console.log(`[Potw-RPC] ${name}`, {
        params,
        response: response ? (JSON.stringify(response).length > 200 ? 'Long response...' : response) : 'Pending'
      });
    },
    error: (msg, error) => {
      console.error(`[Potw-Error] ${msg}`, error);
    }
  };

  /**
   * Quest Tracking Logic
   */
  const QuestTracker = {
    checkAuctionPass: (user) => {
      const status = {
        metSada: user.hiddenItemsFound.includes('SADATURO'),
        hasVeluza: !!user.pokemon['potw-960'],
        hasWugtrio: !!user.pokemon['potw-961'],
        hasCrabominable: !!user.pokemon['potw-740'],
        waterShards: user.items['terawater'] || 0,
        hasSoulDew: user.items['souldew'] > 0,
        netWorth: 0,
      };

      // Since we don't have the full ITEMS list in the browser usually, 
      // we'll log that we can't calculate it precisely without it.
      PotwLogger.info('Quest: Auction Pass Status', status);
      return status;
    },

    checkPurification: (user) => {
      const shadowPkmn = Object.keys(user.pokemon).filter(p => p.includes('💔'));
      const status = {
        shadowCount: shadowPkmn.length,
        hasTrainerCards: (user.items['trainercard1'] || 0) + (user.items['trainercard2'] || 0),
        pokeballs: user.items['pokeball'] || 0,
      };
      PotwLogger.info('Quest: Purification Status', status);
      return status;
    }
  };

  async function callRpc(name, params) {
    if (config.DRY_RUN) {
      PotwLogger.rpc(`[DRY-RUN] ${name}`, params, { status: 'DEFERRED' });
      return { noop: true };
    }
    try {
      const res = await rpc(name, params);
      PotwLogger.rpc(name, params, res);
      return res;
    } catch (e) {
      PotwLogger.error(`RPC ${name} failed`, e);
      throw e;
    }
  }

  async function run() {
    const app = document.getElementsByTagName('my-app')[0];
    if (!app || !app.userData) {
      PotwLogger.error('App or userData not found. Are you on the right page?');
      return;
    }

    const user = app.userData;
    QuestTracker.checkAuctionPass(user);
    QuestTracker.checkPurification(user);

    // 1. Egg Training
    const eggs = user.eggs || [];
    for (const egg of eggs) {
      if (egg.hatch * 1000 < Date.now()) {
        await callRpc('egg_hatch', { egg });
      } else {
        // Try training if possible (logic depends on specific egg_train requirements)
        await callRpc('egg_train', { egg });
      }
    }

    // 2. Collection
    await callRpc('hatch', {});
    await callRpc('throw', {});

    // Schedule next run
    setTimeout(run, config.REFRESH_RATE);
  }

  PotwLogger.info('Starting Potw Automation V3...');
  run();
})();
