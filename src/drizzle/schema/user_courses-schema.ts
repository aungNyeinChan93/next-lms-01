import { index, pgTable, primaryKey, uuid } from "drizzle-orm/pg-core";
import { UsersTable } from "./user-schema";
import { CoureseTable } from "./course-schema";
import { relations } from "drizzle-orm";


export const UserCourseTable = pgTable('userCourses', {
    user_id: uuid().notNull().references(() => UsersTable.id, { onDelete: 'cascade' }),
    course_id: uuid().notNull().references(() => CoureseTable.id, { onDelete: 'cascade' }),
}, (table) => (
    [primaryKey({ columns: [table.course_id, table.user_id] }),
        // {
        //     testIndex: index('testIndex').on(table.user_id)
        // }
    ]
));


export const UserCourseRelations = relations(UserCourseTable, ({ one }) => ({
    user: one(UsersTable, {
        fields: [UserCourseTable.user_id],
        references: [UsersTable.id]
    }),
    course: one(CoureseTable, {
        fields: [UserCourseTable.course_id],
        references: [CoureseTable.id]
    })
}))