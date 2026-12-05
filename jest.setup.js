const { TextDecoder, TextEncoder } = require("node:util");

// jsdom lacks these; react-router 7 needs them at import time.
Object.assign(globalThis, { TextDecoder, TextEncoder });
