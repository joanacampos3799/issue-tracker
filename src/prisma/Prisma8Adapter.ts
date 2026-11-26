import type { Adapter, AdapterAccount, AdapterSession, AdapterUser } from "next-auth/adapters";
import db from "./db";

export function Prisma8Adapter(): Adapter {
  return {
    async createUser(data) {
      const user = await db.orm.public.User.create({
        name: data.name ?? null,
        email: data.email,
        emailVerified: data.emailVerified ?? null,
        image: data.image ?? null,
      });
      return user as AdapterUser;
    },

    async getUser(id) {
      const user = await db.orm.public.User.where({ id }).first();
      return (user as AdapterUser) ?? null;
    },

    async getUserByEmail(email) {
      const user = await db.orm.public.User.where({ email }).first();
      return (user as AdapterUser) ?? null;
    },

    async getUserByAccount({ providerAccountId, provider }) {
      const account = await db.orm.public.Account.where({
        provider,
        providerAccountId,
      }).first();

      if (!account) return null;

      const user = await db.orm.public.User.where({ id: account.userId }).first();
      return (user as AdapterUser) ?? null;
    },

    async updateUser({ id, ...data }) {
      const user = await db.orm.public.User.where({ id }).update({
        ...(data.name !== undefined && { name: data.name }),
        ...(data.email !== undefined && { email: data.email }),
        ...(data.emailVerified !== undefined && { emailVerified: data.emailVerified }),
        ...(data.image !== undefined && { image: data.image }),
      });
      return user as AdapterUser;
    },

    async deleteUser(userId) {
      await db.orm.public.User.where({ id: userId }).delete();
    },

    async linkAccount(data) {
      const account = await db.orm.public.Account.create({
        userId: data.userId,
        type: data.type,
        provider: data.provider,
        providerAccountId: data.providerAccountId,
        refresh_token: data.refresh_token ?? null,
        access_token: data.access_token ?? null,
        expires_at: data.expires_at ?? null,
        token_type: data.token_type ?? null,
        scope: data.scope ?? null,
        id_token: data.id_token ?? null,
        session_state: (data.session_state as string) ?? null,
      });
      return account as unknown as AdapterAccount;
    },

    async unlinkAccount({ providerAccountId, provider }) {
      await db.orm.public.Account.where({
        provider,
        providerAccountId,
      }).delete();
    },

    async createSession(data) {
      const session = await db.orm.public.Session.create({
        sessionToken: data.sessionToken,
        userId: data.userId,
        expires: data.expires,
      });
      return session as AdapterSession;
    },

    async getSessionAndUser(sessionToken) {
      const session = await db.orm.public.Session.where({ sessionToken }).first();
      if (!session) return null;

      const user = await db.orm.public.User.where({ id: session.userId }).first();
      if (!user) return null;

      return {
        session: session as AdapterSession,
        user: user as AdapterUser,
      };
    },

    async updateSession(data) {
      const session = await db.orm.public.Session.where({
        sessionToken: data.sessionToken,
      }).update({
        ...(data.expires && { expires: data.expires }),
        ...(data.userId && { userId: data.userId }),
      });
      return (session as AdapterSession) ?? null;
    },

    async deleteSession(sessionToken) {
      await db.orm.public.Session.where({ sessionToken }).delete();
    },
  };
}