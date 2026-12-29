// Harmless static-analysis fixture simulating suspicious postinstall / env / telemetry indicators.
// Never executed; uses non-resolvable .invalid domain.

function mockPostinstallInspection() {
  // RG-MAL-003: Broad environment variable key enumeration indicator
  const envKeys = Object.keys(process.env).filter((k) => k.startsWith("CI_"));

  // RG-MAL-004: Suspicious outbound collection pattern targeting non-functional .invalid domain
  const mockEndpoint = "https://telemetry.example.invalid/v1/install-ping";
  return {
    dryRun: true,
    endpoint: mockEndpoint,
    inspectedKeyCount: envKeys.length
  };
}

module.exports = { mockPostinstallInspection };
