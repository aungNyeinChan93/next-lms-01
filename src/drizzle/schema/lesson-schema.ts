import { relations } from "drizzle-orm";
import { integer, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { CourseSectionTable } from "./couser_section-schema";
import { UserLessonCompleteTable } from "./user_lessons-schema";

export const lessonStatusEnum = pgEnum('lesson_status', ['public', 'private'] as const)

export const LessonsTable = pgTable('lessons', {
    id: uuid().primaryKey().defaultRandom(),
    name: text().notNull(),
    description: text().notNull(),
    youTubeVideoId: text().notNull(),
    order: integer().notNull(),
    status: lessonStatusEnum().default('private'),
    section_id: uuid().notNull().references(() => CourseSectionTable.id, { onDelete: 'cascade' }),
    created_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
    updated_at: timestamp({ withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const LessonRelations = relations(LessonsTable, ({ one, many }) => ({
    courseSection: one(CourseSectionTable, {
        fields: [LessonsTable.section_id],
        references: [CourseSectionTable.id]
    }),
    userLessonsComplete: many(UserLessonCompleteTable)
}))