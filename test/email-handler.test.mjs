import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { openEmailClient } from "../src/utils/emailHandler.js";

let opened;
let locationHref;

function stubBrowser(userAgent) {
  opened = [];
  locationHref = "";
  Object.defineProperty(globalThis, "navigator", {
    value: { userAgent },
    configurable: true,
  });
  globalThis.window = {
    open: (...args) => opened.push(args),
    location: {
      set href(value) { locationHref = value; },
      get href() { return locationHref; },
    },
  };
}

beforeEach(() => stubBrowser("Mozilla/5.0 (X11; Linux x86_64)"));

test("desktop opens Gmail compose in a new tab with noopener", () => {
  openEmailClient(null);
  assert.equal(opened.length, 1);
  const [url, target, features] = opened[0];
  assert.match(url, /^https:\/\/mail\.google\.com\/mail\/\?view=cm&fs=1&to=rakeshchauhan6651@gmail\.com$/);
  assert.equal(target, "_blank");
  assert.match(features, /noopener/);
  assert.match(features, /noreferrer/);
});

test("desktop encodes a custom subject for Gmail compose", () => {
  openEmailClient(null, "Hello & welcome?");
  assert.match(opened[0][0], /&su=Hello%20%26%20welcome%3F$/);
});

test("mobile uses mailto with an encoded subject", () => {
  stubBrowser("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)");
  openEmailClient(null, "Job opportunity");
  assert.equal(opened.length, 0);
  assert.equal(
    locationHref,
    "mailto:rakeshchauhan6651@gmail.com?subject=Job%20opportunity",
  );
});

test("prevents the default click behaviour when an event is passed", () => {
  let prevented = false;
  openEmailClient({ preventDefault: () => { prevented = true; } });
  assert.equal(prevented, true);
});
