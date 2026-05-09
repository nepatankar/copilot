import { pgTable, serial, varchar, text, timestamp } from 'drizzle-orm/pg-core';

export const links = pgTable('links', {
    id: serial('id').primaryKey(),
    user_id: varchar('user_id', { length: 128 }).notNull(), // Clerk user id
    short_code: varchar('short_code', { length: 32 }).notNull().unique(),
    url: text('url').notNull(),
    created_at: timestamp('created_at', { mode: 'string', withTimezone: true }).notNull().defaultNow(),
    updated_at: timestamp('updated_at', { mode: 'string', withTimezone: true }).notNull().defaultNow(),
});