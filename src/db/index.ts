import { PrismaClient } from "@prisma/client";

// REMOVE THIS LINE:
// import { withAccelerate } from "@prisma/extension-accelerate";

const prismaClientSingleton = () => {
  // REMOVE .$extends(withAccelerate())
  return new PrismaClient();
};

declare global {
  var prisma: undefined | ReturnType<typeof prismaClientSingleton>;
}

const prisma = globalThis.prisma ?? prismaClientSingleton();

export default prisma;

if (process.env.NODE_ENV !== "production") globalThis.prisma = prisma;
