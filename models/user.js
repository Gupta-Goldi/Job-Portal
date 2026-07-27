import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";
const users = [];
export async function createUser({ name, email, password, role = "recruiter" }) {
  const exists = users.find(u => u.email === email);
  if (exists) throw new Error("Email already registered");
  const hashed = await bcrypt.hash(password, 10);
  const user = { id: uuidv4(), name, email, password: hashed, role };
  users.push(user);
  return { ...user, password: undefined };
}
export async function findByEmail(email) { return users.find(u => u.email === email); }
export async function validateUser(email, password) {
  const user = users.find(u => u.email === email);
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return null;
  return { ...user, password: undefined };
}
export function getAllUsers() { return users.map(u => ({ ...u, password: undefined })); }
