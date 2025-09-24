import { relations } from "drizzle-orm";
import { index, integer, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { CoureseTable } from "./course-schema";
import { LessonsTable } from "./lesson-schema";

export const courseSectionStatusEnum = pgEnum('course_section_status', ['public', 'private'] as const)


export const CourseSectionTable = pgTable('courseSections', {
    id: uuid().primaryKey().defaultRandom(),
    name: text().notNull(),
    order: integer().notNull(),
    status: courseSectionStatusEnum().default('private'),
    course_id: uuid().notNull().references(() => CoureseTable.id, { onDelete: 'cascade' }),
    created_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
    updated_at: timestamp({ withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const CourseSectionRelations = relations(CourseSectionTable, ({ one, many }) => ({
    course: one(CoureseTable, {
        fields: [CourseSectionTable.course_id],
        references: [CoureseTable.id]
    }),
    lessons: many(LessonsTable)
}))