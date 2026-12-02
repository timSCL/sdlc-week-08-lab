export const books = Object.freeze([
  { id: 1, title: "Secure Software Engineering" },
  { id: 2, title: "Threat Modeling in Practice" },
  { id: 3, title: "Web Application Security" }
]);
export const orders = Object.freeze([
  { id: 5001, ownerId: "alice", bookId: 1, total: 250000 },
  { id: 5002, ownerId: "bob", bookId: 2, total: 180000 },
  { id: 5003, ownerId: "alice", bookId: 3, total: 210000 }
]);
