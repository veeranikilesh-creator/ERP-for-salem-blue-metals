import { PrismaClient } from '@prisma/client';
const db = new PrismaClient();
async function main() {
  const users = await db.user.findMany({ select: { id: true, username: true, email: true, role: true } });
  console.log(JSON.stringify(users, null, 2));
  await db.$disconnect();
}
main();
