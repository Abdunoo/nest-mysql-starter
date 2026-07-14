import { mysqlTable, varchar, timestamp, int } from 'drizzle-orm/mysql-core';
import { users } from './users';
import { relations } from 'drizzle-orm';

export const refreshTokens = mysqlTable('refresh_tokens', {
  token: varchar('token', { length: 512 }).primaryKey(),
  userId: int('user_id')
    .notNull()
    .references(() => users.id),
  expiresAt: timestamp('expires_at').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const refreshTokensRelations = relations(refreshTokens, ({ one }) => ({
  user: one(users, {
    fields: [refreshTokens.userId],
    references: [users.id],
  }),
}));
