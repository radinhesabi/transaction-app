const jsonServer = require("json-server");
const server = jsonServer.create();
const router = jsonServer.router("data/db.json");
const middlewares = jsonServer.defaults();

const PORT = 3000;

server.use(middlewares);

server.use((req, res, next) => {
  if (req.method !== "GET") {
    return res.status(403).json({ error: "GET only" });
  }
  next();
});

server.get("/", (req, res) => {
  res.json({
    endpoint: "GET /transactions",
    params: {
      id: "Search refId",
      sort: "asc or desc",
      by: "price or date",
    },
    examples: {
      all: "/transactions",
      search: "/transactions?id=123",
      sortPriceDesc: "/transactions?by=price&sort=desc",
      sortDateAsc: "/transactions?by=date&sort=asc",
      combined: "/transactions?id=123&by=price&sort=desc",
    },
  });
});

server.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

server.get("/transactions", (req, res, next) => {
  const { id, sort, by } = req.query;

  const jsonServerQuery = {};

  if (id) {
    jsonServerQuery.refId_like = id;
  }

  if (by === "price") {
    jsonServerQuery._sort = "price";
    jsonServerQuery._order = sort === "asc" ? "asc" : "desc";
  } else if (by === "date") {
    jsonServerQuery._sort = "date";
    jsonServerQuery._order = sort === "asc" ? "asc" : "desc";
  }

  if (!jsonServerQuery._sort) {
    jsonServerQuery._sort = "date";
    jsonServerQuery._order = "desc";
  }

  if (sort && !["asc", "desc"].includes(sort)) {
    jsonServerQuery._order = "desc";
  }

  req.query = jsonServerQuery;
  next();
});

server.use(router);

server.listen(PORT, () => {
  console.log(`✅ Server: http://localhost:${PORT}`);
});
