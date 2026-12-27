/* eslint-env node */
/* eslint-disable @typescript-eslint/no-var-requires */
"use strict";
// License: CC0 1.0

const {parsePath} = require("../lib/util");

describe("parsePath", function() {
  it("does not throw on non-UTF-8 escapes", function() {
    const url = new URL("http://example.com/a/%B0%A1.scm");
    expect(parsePath(url).name).to.equal("%B0%A1.scm");
    expect(parsePath(new URL("http://example.com/100%.txt")).name).
      to.equal("100%.txt");
  });

  it("still decodes the valid parts", function() {
    const url = new URL("http://example.com/b%20c/%B0.txt");
    expect(parsePath(url).full).to.equal("b c/%B0.txt");
    expect(parsePath(new URL("http://example.com/%C3%A9%B0.txt")).name).
      to.equal("é%B0.txt");
  });
});
