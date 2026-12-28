/* eslint-env node */
/* eslint-disable @typescript-eslint/no-var-requires */
"use strict";
// License: CC0 1.0

const {
  firefoxFileName,
  parsePath,
  sanitizePathGeneric,
  sanitizePathWindows,
} = require("../lib/util");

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

describe("sanitizePath", function() {
  for (const sanitize of [sanitizePathGeneric, sanitizePathWindows]) {
    it(`removes what Firefox refuses (${sanitize.name})`, function() {
      expect(sanitize("a\u200bb\u200ec\u00add\x01\x7f.txt")).
        to.equal("abcd.txt");
      expect(sanitize("a\u00a0b\tc\u2003d\u2028e.txt")).
        to.equal("a b c d e.txt");
      expect(sanitize("\u200b.hidden")).to.equal("hidden");
    });

    it(`keeps legal names (${sanitize.name})`, function() {
      for (const name of ["100%.txt", "a  b.txt", "ä 漢\u3000字 😀.txt"]) {
        expect(sanitize(name)).to.equal(name);
      }
    });
  }
});

describe("Firefox file names", function() {
  it("has no extension with spaces in it", function() {
    expect(parsePath("Mr. Smith goes").full).to.equal("Mr\u2024 Smith goes");
    expect(parsePath("Dr. Who.mkv").full).to.equal("Dr. Who.mkv");
  });

  it("appends .download to reserved extensions", function() {
    expect(firefoxFileName("a/setup.URL")).to.equal("a/setup.URL.download");
    expect(firefoxFileName("a.url.txt")).to.equal("a.url.txt");
  });
});

describe("sanitizePathWindows", function() {
  it("keeps #", function() {
    expect(sanitizePathWindows("#massdownload")).to.equal("#massdownload");
  });
});
