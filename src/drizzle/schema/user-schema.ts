import { relations } from "drizzle-orm";
import { pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { UserCourseTable } from "./user_courses-schema";

export const userRoleEnum = pgEnum('user_roles', ['user', 'admin'] as const)

export const UsersTable = pgTable('users', {
    id: uuid().primaryKey().defaultRandom(),
    clerk_id: text().notNull(),
    name: text().notNull(),
    email: text().notNull().unique(),
    password: text(),
    role: userRoleEnum().default('user'),

    created_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
    updated_at: timestamp({ withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
    deleted_at: timestamp({ withTimezone: true })
});


export const UserRealtions = relations(UsersTable, ({ one, many }) => ({
    userCourses: many(UserCourseTable)
}))