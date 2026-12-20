const test = require("node:test");
const assert = require("node:assert");
const app = require("./app");

test("GET /hello greets by name", async () => {
  const server = app.listen(0);
  try {
    const { port } = server.address();
    const res = await fetch(`http://localhost:${port}/hello?name=Rave`);
    assert.strictEqual(res.status, 200);
    const body = await res.json();
    assert.strictEqual(body.message, "hello Rave");
  } finally {
    server.close();
  }
});
