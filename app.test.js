const test = require("node:test");
const assert = require("node:assert");
const app = require("./app");

test("GET /hello greets by name", async () => {
  const server = app.listen(0);
  const { port } = server.address();
  const res = await fetch(`http://localhost:${port}/hello?name=Rave`);
  const body = await res.json();
  server.close();
  assert.strictEqual(body.message, "hello Rave");
});
