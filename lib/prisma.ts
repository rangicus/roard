// Imports

import "dotenv/config";

import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// Setup

const connectionString = `${process.env.DATABASE_URL}`;
const schema = new URL(connectionString).searchParams.get(`schema`) || `public`;
console.log(`PostgreSQL Schema:`, schema);

const adapter = new PrismaPg({ connectionString }, { schema });
const prisma = new PrismaClient({ adapter });

export { prisma };
