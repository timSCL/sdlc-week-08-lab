// Only verified identities and trusted resource records enter this function.
export function canReadOrder(user, order) {
  if (!user || !order || typeof user.id !== "string") return false;
  if (!["student", "admin"].includes(user.role)) return false;
  return user.role === "admin" || user.id === order.ownerId;
}
