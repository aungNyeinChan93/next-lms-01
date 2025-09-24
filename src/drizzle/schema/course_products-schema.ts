import { relations } from "drizzle-orm";
import { index, integer, pgEnum, pgTable, primaryKey, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { CoureseTable } from "./course-schema";
import { ProductsTable } from "./product-schems";


export const CourseProductTable = pgTable('course_porducts', {
    course_id: uuid().notNull().references(() => CoureseTable.id, { onDelete: 'restrict' }),
    product_id: uuid().notNull().references(() => ProductsTable.id, { onDelete: 'cascade' }),
    created_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
    updated_at: timestamp({ withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
}, (table) => ([primaryKey({ columns: [table.course_id, table.product_id] })]));

export const CourseProductRelations = relations(CourseProductTable, ({ one, many }) => ({
    course: one(CoureseTable, {
        fields: [CourseProductTable.course_id],
        references: [CoureseTable.id]
    }),
    product: one(ProductsTable, {
        fields: [CourseProductTable.product_id],
        references: [ProductsTable.id]
    })
}))