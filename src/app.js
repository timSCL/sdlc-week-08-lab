import { books, orders } from "./data.js";
import { canReadOrder } from "./authorization.js";
import { isValidSearch } from "./validation.js";

function json(res, status, body) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  res.end(JSON.stringify(body));
}

// No authentication adapter by default: protected routes deny access.
// Tests inject a classroom-only verifier into the in-process factory.
export function createApp({ authenticate = async () => null,
  listBooks = () => books, onError = () => {} } = {}) {
  return async (req, res) => {
    try {
      const url = new URL(req.url, "http://127.0.0.1");
      const path = url.pathname;
      if (req.method !== "GET") {
        res.setHeader("Allow", "GET");
        return json(res, 405, { error: "method not allowed" });
      }
      if (path === "/health") return json(res, 200, { status: "ok" });
      if (path === "/api/books") return json(res, 200, await listBooks());
      if (path === "/api/search") {
        const values = url.searchParams.getAll("q");
        if (values.length !== 1 || !isValidSearch(values[0])) {
          return json(res, 400, { error: "invalid search" });
        }
        const q = values[0].toLowerCase();
        return json(res, 200, (await listBooks()).filter(
          book => book.title.toLowerCase().includes(q)));
      }
      const orderMatch = /^\/api\/orders\/([0-9]+)$/.exec(path);
      if (orderMatch || path === "/api/admin/summary") {
        const user = await authenticate(req);
        if (!user) return json(res, 401, { error: "authentication required" });
        if (path === "/api/admin/summary") {
          if (user.role !== "admin") return json(res, 403, { error: "forbidden" });
          return json(res, 200, { orderCount: orders.length });
        }
        const order = orders.find(o => String(o.id) === orderMatch[1]);
        if (!order) return json(res, 404, { error: "not found" });
        if (!canReadOrder(user, order)) return json(res, 403, { error: "forbidden" });
        return json(res, 200, order);
      }
      return json(res, 404, { error: "not found" });
    } catch (error) {
      onError(error); // Internal reporting only; never send exception details.
      if (!res.headersSent) return json(res, 500, { error: "internal error" });
      res.end();
    }
  };
}
