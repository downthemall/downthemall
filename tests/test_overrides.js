/* eslint-env node */
/* eslint-disable @typescript-eslint/no-var-requires */
"use strict";
// License: CC0 1.0

const {applyOverrides} = require("../lib/item");

describe("applyOverrides", function() {
  it("applies mask and referrer to the given item only", function() {
    const items = [{url: "a"}, {url: "b", referrer: "http://x/"}];
    applyOverrides(items, [[1, {mask: "x_*name*", referrer: ""}]]);
    expect(items[0]).to.deep.equal({url: "a"});
    expect(items[1]).to.deep.include({mask: "x_*name*", referrer: ""});
  });

  it("treats an emptied mask as unset", function() {
    const items = [{url: "a", mask: "old"}];
    applyOverrides(items, [[0, {mask: ""}], [9, {mask: "z"}]]);
    expect(items[0].mask).to.be.undefined;
  });
});
