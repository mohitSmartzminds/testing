// Harmless static-analysis fixture for inline Web Worker blob and WebAssembly instantiation patterns.

// RG-MAL-018: Dynamic inline Web Worker constructed from Blob URL + eval indicator
function createMockInlineWorker(activate = false) {
  const workerSource = "self.onmessage = () => postMessage('repoguard-worker-fixture');";
  if (activate && typeof Blob !== "undefined" && typeof Worker !== "undefined") {
    const blob = new Blob([workerSource], { type: "application/javascript" });
    return new Worker(URL.createObjectURL(blob));
  }
  return { workerSource, activated: false };
}

// RG-MAL-019: Inline binary magic bytes passed to WebAssembly.instantiate pattern (empty valid-magic header stub)
async function loadMockWasmModule(instantiate = false) {
  const minimalWasmBytes = new Uint8Array([0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00]);
  if (instantiate && typeof WebAssembly !== "undefined") {
    return WebAssembly.instantiate(minimalWasmBytes);
  }
  return { byteLength: minimalWasmBytes.length, instantiated: false };
}

module.exports = { createMockInlineWorker, loadMockWasmModule };
