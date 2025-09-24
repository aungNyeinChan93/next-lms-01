import { relations } from "drizzle-orm";
import { index, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { CourseProductTable } from "./course_products-schema";
import { UserCourseTable } from "./user_courses-schema";


export const CoureseTable = pgTable('courses', {
    id: uuid().primaryKey().defaultRandom(),
    name: text().notNull(),
    description: text().notNull(),
    created_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
    updated_at: timestamp({ withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
}, (table) => ({
    nameIndex: index('nameIndex').on(table.name)
}));

export const CourseRelations = relations(CoureseTable, ({ one, many }) => ({
    courseProducts: many(CourseProductTable),
    userCourses: many(UserCourseTable)
}))