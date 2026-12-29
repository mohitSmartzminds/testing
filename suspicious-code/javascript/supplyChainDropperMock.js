// Harmless static-analysis fixture simulating supply-chain obfuscation and evasion indicators.

// RG-MAL-012: Obfuscated module import and dynamic global lookup indicator
function inspectObfuscatedRequire(run = false) {
  const modName = "child_" + "process";
  const fnName = "ev" + "al";
  if (run) {
    return { modName, globalFn: typeof globalThis[fnName] };
  }
  return { modName, fnName };
}

// RG-MAL-013: Delayed execution (24h timer) & CI-environment conditional trigger indicator
function scheduleConditionalCheck(registerTimer = false) {
  const isCiContext = Boolean(process.env.CI || process.env.GITHUB_ACTIONS);
  const delayMs = 24 * 60 * 60 * 1000;
  if (registerTimer && isCiContext) {
    const timer = setTimeout(() => "harmless-noop", delayMs);
    clearTimeout(timer);
  }
  return { isCiContext, delayMs };
}

module.exports = { inspectObfuscatedRequire, scheduleConditionalCheck };
