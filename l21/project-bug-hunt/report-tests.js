const test = require("node:test");
const assert = require("node:assert");
const { fakeFetch } = require("./fake-fetch.js");
const { report } = require("./report.js");

const API = "https://jsonplaceholder.typicode.com";

// report-এর test (async!)
