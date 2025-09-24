import { pgTable, primaryKey, timestamp, uuid } from "drizzle-orm/pg-core"

import { UsersTable } from "./user-schema"
import { LessonsTable } from "./lesson-schema"
import { relations } from "drizzle-orm"

export const UserLessonCompleteTable = pgTable(
    "user_lesson_complete",
    {
        user_id: uuid()
            .notNull()
            .references(() => UsersTable.id, { onDelete: "cascade" }),
        lesson_id: uuid()
            .notNull()
            .references(() => LessonsTable.id, { onDelete: "cascade" }),
        created_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
        updated_at: timestamp({ withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),

    },
    t => [primaryKey({ columns: [t.user_id, t.lesson_id] })]
)

export const UserLessonCompleteRelationships = relations(
    UserLessonCompleteTable,
    ({ one }) => ({
        user: one(UsersTable, {
            fields: [UserLessonCompleteTable.user_id],
            references: [UsersTable.id],
        }),
        lesson: one(LessonsTable, {
            fields: [UserLessonCompleteTable.lesson_id],
            references: [LessonsTable.id],
        }),
    })
)