import bcrypt from "bcryptjs";

export interface DemoUser {
  id: string;
  username: string;
  email: string;
  password: string;
  name: string;
  role: string;
  avatarUrl: string | null;
}

const hashCache: Record<string, string> = {};

async function hashPassword(pw: string): Promise<string> {
  if (hashCache[pw]) return hashCache[pw];
  hashCache[pw] = await bcrypt.hash(pw, 10);
  return hashCache[pw];
}

let _users: DemoUser[] | null = null;

async function getUsers(): Promise<DemoUser[]> {
  if (_users) return _users;
  const hashed = await Promise.all([
    hashPassword("superadmin123"),
    hashPassword("admin123"),
    hashPassword("manager123"),
    hashPassword("employee123"),
  ]);
  _users = [
    {
      id: "demo-superadmin",
      username: "superadmin",
      email: "superadmin@sasha-erp.local",
      password: hashed[0],
      name: "Super Admin",
      role: "superadmin",
      avatarUrl: null,
    },
    {
      id: "demo-admin",
      username: "admin",
      email: "admin@sasha-erp.local",
      password: hashed[1],
      name: "Admin User",
      role: "admin",
      avatarUrl: null,
    },
    {
      id: "demo-manager",
      username: "manager",
      email: "manager@sasha-erp.local",
      password: hashed[2],
      name: "Manager User",
      role: "manager",
      avatarUrl: null,
    },
    {
      id: "demo-employee",
      username: "employee",
      email: "employee@sasha-erp.local",
      password: hashed[3],
      name: "Employee User",
      role: "employee",
      avatarUrl: null,
    },
  ];
  return _users;
}

export async function findDemoUser(identifier: string): Promise<DemoUser | null> {
  const users = await getUsers();
  return (
    users.find(
      (u) =>
        u.username.toLowerCase() === identifier.toLowerCase() ||
        u.email.toLowerCase() === identifier.toLowerCase(),
    ) ?? null
  );
}

export async function findDemoUserById(id: string): Promise<DemoUser | null> {
  const users = await getUsers();
  return users.find((u) => u.id === id) ?? null;
}

export async function verifyDemoUser(
  identifier: string,
  password: string,
): Promise<{ user: Omit<DemoUser, "password"> } | { error: string }> {
  const user = await findDemoUser(identifier);
  if (!user) return { error: "Invalid credentials" };
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return { error: "Invalid credentials" };
  const { password: _, ...safe } = user;
  return { user: safe };
}
