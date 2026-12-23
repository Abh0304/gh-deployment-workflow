// Unit testing of getExcuse function
const test = require("node:test");
const assert = require("node:assert");

const {getExcuses} = require("./excuse.js")

// A function that checks the test
test("returns the first excuse", () => {
    assert.strictEqual(getExcuses(0),"My cat ate my dog");
});