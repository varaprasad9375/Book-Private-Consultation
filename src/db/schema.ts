import { relations } from 'drizzle-orm';
import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull().unique(),
  name: text('name').notNull().default('Studio Admin'),
  role: text('role').notNull().default('viewer'), // 'admin' | 'editor' | 'viewer'
  passwordHash: text('password_hash'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const categories = pgTable('categories', {
  id: serial('id').primaryKey(),
  name: text('name').notNull().unique(),
  slug: text('slug').notNull().unique(),
  description: text('description').notNull().default(''),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const projects = pgTable('projects', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  categoryId: integer('category_id').references(() => categories.id, {
    onDelete: 'set null',
  }),
  categoryName: text('category_name').notNull(),
  location: text('location').notNull(),
  year: text('year').notNull(),
  areaSqm: text('area_sqm').notNull().default(''),
  client: text('client').notNull().default('Private Commission'),
  shortDescription: text('short_description').notNull(),
  concept: text('concept').notNull(),
  materials: text('materials').notNull(),
  coverImage: text('cover_image').notNull(),
  galleryImages: jsonb('gallery_images').$type<string[]>().notNull().default([]),
  featured: boolean('featured').notNull().default(false),
  status: text('status').notNull().default('published'), // 'published' | 'draft'
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const enquiries = pgTable('enquiries', {
  id: serial('id').primaryKey(),
  fullName: text('full_name').notNull(),
  email: text('email').notNull(),
  phone: text('phone').notNull().default(''),
  projectType: text('project_type').notNull(),
  estimatedBudget: text('estimated_budget').notNull().default('Undisclosed'),
  projectLocation: text('project_location').notNull().default(''),
  message: text('message').notNull(),
  status: text('status').notNull().default('new'), // 'new' | 'reviewed' | 'replied' | 'archived'
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const consultations = pgTable('consultations', {
  id: serial('id').primaryKey(),
  fullName: text('full_name').notNull(),
  email: text('email').notNull(),
  phone: text('phone').notNull().default(''),
  meetingType: text('meeting_type').notNull(), // 'Studio Visit' | 'Video Call' | 'Site Walkthrough'
  preferredDate: text('preferred_date').notNull(), // YYYY-MM-DD
  timeSlot: text('time_slot').notNull(),
  projectBrief: text('project_brief').notNull().default(''),
  status: text('status').notNull().default('pending'), // 'pending' | 'confirmed' | 'completed' | 'cancelled'
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const studioSettings = pgTable('studio_settings', {
  id: serial('id').primaryKey(),
  studioName: text('studio_name').notNull().default('ARCHÉ'),
  tagline: text('tagline').notNull().default('Architecture Beyond Boundaries.'),
  email: text('email').notNull().default('studio@arche-architects.com'),
  phone: text('phone').notNull().default('+41 44 580 24 90'),
  address: text('address').notNull().default('Talstrasse 83, 8001 Zürich'),
  city: text('city').notNull().default('Zürich · Milan · Kyoto'),
  instagramUrl: text('instagram_url').notNull().default('https://instagram.com'),
  linkedinUrl: text('linkedin_url').notNull().default('https://linkedin.com'),
  pinterestUrl: text('pinterest_url').notNull().default('https://pinterest.com'),
  foundedYear: text('founded_year').notNull().default('2011'),
  completedProjects: text('completed_projects').notNull().default('118'),
  awardsWon: text('awards_won').notNull().default('34'),
  countriesServed: text('countries_served').notNull().default('16'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const categoriesRelations = relations(categories, ({ many }) => ({
  projects: many(projects),
}));

export const projectsRelations = relations(projects, ({ one }) => ({
  category: one(categories, {
    fields: [projects.categoryId],
    references: [categories.id],
  }),
}));
