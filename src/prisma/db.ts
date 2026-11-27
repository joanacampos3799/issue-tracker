import 'dotenv/config';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };
import type {Models} from './contract.d.ts';
import type {Scalars} from '@prisma/orm-postgres/family-contract/types';
export const contract = contractFromJson<Contract>(contractJson);
 const prismaClientSingleton = () => {return postgres({
  contract,
  url: process.env['DATABASE_URL']!,
});
 }
declare const globalThis: {
  prismaGlobal: ReturnType<typeof prismaClientSingleton>;
} & typeof global;

const db = globalThis.prismaGlobal ?? prismaClientSingleton();

export default db;

if (process.env.NODE_ENV !== "production") globalThis.prismaGlobal = db;

export type Status = Scalars<Models.public_Issue>['status'];
export const statuses = db.enums.public.Status.values;
export type Issue = Scalars<Models.public_Issue>;
export type User = Models.public_User;