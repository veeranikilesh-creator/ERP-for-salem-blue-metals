import { PrismaClient } from '@prisma/client';
const db = new PrismaClient();
async function main() {
  const users = await db.user.findMany({ select: { id: true, username: true, role: true, password: true } });
  for (const u of users) {
    console.log(u.username, u.role, u.password.substring(0, 30) + '...');
  }
  await db.$disconnect();
}
main();
