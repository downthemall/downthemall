/* eslint-env node */
/* eslint-disable @typescript-eslint/no-var-requires */
"use strict";
// License: CC0 1.0

const {importText, jsonExporter} = require("../lib/imex");

const REFERRER = "http://example.com/a%20page?x=1&y=2";

describe("Import/Export referrer", function() {
  it("survives a JSON round trip", function() {
    const text = jsonExporter.getText([
      {url: "http://example.com/f.bin", referrer: REFERRER}
    ]);
    const [item] = importText(text);
    expect(item.referrer).to.equal(REFERRER);
    expect(item.usableReferrer).to.equal("http://example.com/a page?x=1&y=2");
  });

  it("does not drop the item when invalid", function() {
    const [item] = importText(
      JSON.stringify([{url: "http://example.com/f", referrer: "nonsense"}]));
    expect(item.url).to.equal("http://example.com/f");
    expect(item.referrer).to.be.undefined;
  });

  it("is not cut at the second = in text imports", function() {
    const [item] = importText(
      `http://example.com/f.bin\n  referer=${REFERRER}`);
    expect(item.referrer).to.equal(REFERRER);
  });
});
