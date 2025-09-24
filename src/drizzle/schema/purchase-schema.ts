import { relations } from "drizzle-orm";
import {
    pgTable,
    integer,
    jsonb,
    uuid,
    text,
    timestamp,
} from "drizzle-orm/pg-core"
import { UsersTable } from "./user-schema";
import { ProductsTable } from "./product-schems";


export const PurchaseTable = pgTable("purchases", {
    id: uuid().primaryKey().defaultRandom(),
    price: integer().notNull(),
    productDetails: jsonb()
        .notNull()
        .$type<{ name: string; description: string; imageUrl: string }>(),
    userId: uuid()
        .notNull()
        .references(() => UsersTable.id, { onDelete: "restrict" }),
    productId: uuid()
        .notNull()
        .references(() => ProductsTable.id, { onDelete: "restrict" }),
    stripeSessionId: text().notNull().unique(),
    refundedAt: timestamp({ withTimezone: true }),

    created_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
    updated_at: timestamp({ withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),

})

export const PurchaseRelationships = relations(PurchaseTable, ({ one }) => ({
    user: one(UsersTable, {
        fields: [PurchaseTable.userId],
        references: [UsersTable.id],
    }),
    product: one(ProductsTable, {
        fields: [PurchaseTable.productId],
        references: [ProductsTable.id],
    }),
}))