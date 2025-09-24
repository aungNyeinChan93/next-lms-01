import { relations } from "drizzle-orm";
import { index, integer, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { CourseProductTable } from "./course_products-schema";

export const productStatusEnum = pgEnum('products_status', ['public', 'private'] as const)

export const ProductsTable = pgTable('products', {
    id: uuid().primaryKey().defaultRandom(),
    name: text().notNull(),
    description: text().notNull(),
    image_url: text().notNull(),
    price: integer().notNull(),
    status: productStatusEnum().default('private'),

    created_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
    updated_at: timestamp({ withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
},);

export const ProductRelations = relations(ProductsTable, ({ one, many }) => ({
    courseProducts: many(CourseProductTable)
}))










