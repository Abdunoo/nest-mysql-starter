import {
  mysqlTable,
  int,
  varchar,
  timestamp,
  boolean,
} from 'drizzle-orm/mysql-core';
import { relations } from 'drizzle-orm';
import { roles, Role } from './roles';

export const users = mysqlTable('users', {
  id: int('id').autoincrement().primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  email: varchar('email', { length: 255 }).unique().notNull(),
  password: varchar('password', { length: 255 }).notNull(),
  roleId: int('role_id').notNull(),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const usersRelations = relations(users, ({ one }) => ({
  role: one(roles, {
    fields: [users.roleId],
    references: [roles.id],
  }),
}));

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type UserWithRole = User & {
  role: Role;
};

export type UserListItem = Omit<User, 'password'> & {
  role: Pick<Role, 'id' | 'name'>;
};
