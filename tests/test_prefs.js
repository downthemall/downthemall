/* eslint-env node */
/* eslint-disable @typescript-eslint/no-var-requires */
"use strict";
// License: CC0 1.0

describe("Prefs", function() {
  const stored = {
    "finish-notification": false,
    "tooltip": false,
    "retries": 0,
  };
  const saved = {};
  let Prefs;
  let PrefWatcher;

  before(function() {
    saved.browser = global.browser;
    saved.chrome = global.chrome;
    saved.navigator = Object.getOwnPropertyDescriptor(global, "navigator");
    global.chrome = {runtime: {id: "test"}};
    global.browser = {
      storage: {
        local: {
          get: () => Promise.resolve({prefs: Object.assign({}, stored)}),
          set: () => Promise.resolve(),
        },
        onChanged: {addListener: () => undefined},
      },
    };
    Object.defineProperty(global, "navigator", {
      configurable: true,
      value: {appVersion: ""},
    });
    ({Prefs, PrefWatcher} = require("../lib/prefs"));
  });

  after(function() {
    global.browser = saved.browser;
    global.chrome = saved.chrome;
    if (saved.navigator) {
      Object.defineProperty(global, "navigator", saved.navigator);
    }
    else {
      delete global.navigator;
    }
  });

  it("keeps stored false over a true default", async function() {
    expect(await Prefs.get("finish-notification", true)).to.equal(false);
    expect(await Prefs.get("tooltip", true)).to.equal(false);
  });

  it("keeps stored zero over a non-zero default", async function() {
    expect(await Prefs.get("retries", 5)).to.equal(0);
  });

  it("falls back to the default for unknown keys", async function() {
    expect(await Prefs.get("no-such-pref", "fallback")).to.equal("fallback");
  });

  it("gives watchers the stored value on startup", async function() {
    const watcher = new PrefWatcher("finish-notification", true);
    await Prefs.get("finish-notification");
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(watcher.value).to.equal(false);
  });
});
