/* eslint-env node */
/* eslint-disable @typescript-eslint/no-var-requires */
"use strict";
// License: CC0 1.0

const {keyName} = require("../uikit/lib/util");

describe("keyName", function() {
  it("follows the printed letter on AZERTY", function() {
    expect(keyName({key: "a", code: "KeyQ"})).to.equal("KeyA");
    expect(keyName({key: "A", code: "KeyQ"})).to.equal("KeyA");
  });

  it("falls back to the position for other keys", function() {
    expect(keyName({key: "ф", code: "KeyA"})).to.equal("KeyA");
    expect(keyName({key: "å", code: "KeyA"})).to.equal("KeyA");
    expect(keyName({key: "Delete", code: "Delete"})).to.equal("Delete");
    expect(keyName({key: " ", code: "Space"})).to.equal("Space");
  });
});
