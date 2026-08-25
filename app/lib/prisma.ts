import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { PrismaClient } from "@/generated/prisma/client";

// 1. 定义全局变量类型，防止 TypeScript 报错
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// 2. 封装创建客户端的逻辑
function createPrismaClient() {
  // 优先读取环境变量，如果不存在则抛出明确错误（避免意外连接错误数据库）
  const connectionString = process.env.DATABASE_URL;
  
  if (!connectionString) {
    throw new Error("❌ 缺少 DATABASE_URL 环境变量，请检查 .env 文件配置！");
  }

  // 创建连接池（注意拼写是 pool，不是 poll）
  const pool = new Pool({ connectionString });
  
  // 创建 Prisma 适配器
  const adapter = new PrismaPg(pool);

  return new PrismaClient({
    adapter,
    // 开发环境打印查询日志，生产环境仅打印错误
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });
}

// 3. 实现单例模式并导出
// 如果全局已有实例则复用，否则创建新实例
export const prisma = globalForPrisma.prisma ?? createPrismaClient();

// 4. 在非生产环境下，将实例挂载到全局对象上（防止热重载导致连接数爆炸）
if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}