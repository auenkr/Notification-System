import { boolean, date, integer, pgEnum, pgTable, timestamp, varchar } from "drizzle-orm/pg-core";
import * as pg from 'drizzle-orm/pg-core'

const timestamps = {
    updated_at: timestamp("created_at").$onUpdate(() => new Date()).notNull(),
    created_at: timestamp("updated_at").defaultNow().notNull(),
}

export const userTable = pgTable("users", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    email: varchar("email").notNull().unique(), // index
    password: varchar("password").notNull(), // index
    ...timestamps
}, (table) => [
    pg.index("user_id_idx").on(table.id),
    pg.index("user_email_idx").on(table.email),
]);

export const apiTokenTable = pgTable("api_tokens", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId: integer("user_id").notNull().references(() => userTable.id),
    name: varchar("name").notNull(),
    token: varchar("token").unique().notNull(), // index
    ...timestamps
}, (table) => [
    pg.index("api_token_idx").on(table.token),
    pg.index("api_user_id_idx").on(table.userId),
]);

export const templateTable = pgTable("templates", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(), // index
    userId: integer("user_id").notNull().references(() => userTable.id), // index
    name: varchar("name").notNull(),
    content: varchar("content").notNull(),
    params: varchar("params").array().notNull().default([]),
    verified: boolean("verified").notNull().default(false),
    ...timestamps
}, (table) => [
    pg.index("template_id_idx").on(table.id),
    pg.index("template_user_id_idx").on(table.userId),
]);

export const NotificationTypeEnum = pgEnum("notificationType", ["sms", "email"]);

export const notificationTable = pgTable("notifications", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(), // index
    userId: integer("user_id").notNull().references(() => userTable.id), // index
    type: NotificationTypeEnum().notNull(),
    templateId: integer("template_id").notNull().references(() => templateTable.id),
    params: varchar("params").array().notNull().default([]),
    status: varchar("status").notNull().default("pending"),
    sentAt: date("sent_at"),
    error: varchar("error"),
    ...timestamps
}, (table) => [
    pg.index("notification_id_idx").on(table.id),
    pg.index("notification_user_id_idx").on(table.userId),
]);

// For Domain
export const blackListTable = pgTable("black_list", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(), // index
    type: NotificationTypeEnum().notNull(),
    value: varchar("value").notNull().unique(),
    ...timestamps
}, (table) => [
    pg.index("black_list_id_idx").on(table.id),
    pg.index("black_list_value_idx").on(table.value, table.type),
]);

// For User level Block
export const suppressionTable = pgTable("suppression", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(), // index
    userId: integer("user_id").notNull().references(() => userTable.id), // index
    type: NotificationTypeEnum().notNull(),
    ...timestamps
}, (table) => [
    pg.index("suppression_id_idx").on(table.id),
    pg.index("suppression_user_id_idx").on(table.userId, table.type),
]);
