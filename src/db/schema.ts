import { pgTable, serial, text, varchar, integer, boolean, timestamp, date, decimal } from "drizzle-orm/pg-core";

// ─── Families ──────────────────────────────────────────────
export const families = pgTable("families", {
  id: serial("id").primaryKey(),
  familyName: varchar("family_name", { length: 255 }).notNull(),
  headOfFamily: varchar("head_of_family", { length: 255 }).notNull(),
  nationalId: varchar("national_id", { length: 50 }).notNull().unique(),
  phoneNumber: varchar("phone_number", { length: 20 }).notNull(),
  email: varchar("email", { length: 255 }),
  location: varchar("location", { length: 255 }).notNull(),
  subCounty: varchar("sub_county", { length: 255 }),
  county: varchar("county", { length: 100 }).notNull(),
  numberOfDependents: integer("number_of_dependents").notNull().default(1),
  numberOfChildren: integer("number_of_children").notNull().default(0),
  numberOfElderly: integer("number_of_elderly").notNull().default(0),
  specialNeeds: text("special_needs"),
  registrationDate: date("registration_date").notNull().defaultNow(),
  isActive: boolean("is_active").notNull().default(true),
  registeredBy: varchar("registered_by", { length: 255 }).notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// ─── Pickup Cards ──────────────────────────────────────────
export const pickupCards = pgTable("pickup_cards", {
  id: serial("id").primaryKey(),
  cardNumber: varchar("card_number", { length: 50 }).notNull().unique(),
  familyId: integer("family_id").notNull(),
  qrCode: text("qr_code"),
  issueDate: date("issue_date").notNull().defaultNow(),
  expiryDate: date("expiry_date"),
  isActive: boolean("is_active").notNull().default(true),
  timesUsed: integer("times_used").notNull().default(0),
  lastUsed: timestamp("last_used"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// ─── Donors ────────────────────────────────────────────────
export const donors = pgTable("donors", {
  id: serial("id").primaryKey(),
  donorName: varchar("donor_name", { length: 255 }).notNull(),
  donorType: varchar("donor_type", { length: 50 }).notNull(), // individual, corporate, institution
  contactPerson: varchar("contact_person", { length: 255 }),
  email: varchar("email", { length: 255 }),
  phoneNumber: varchar("phone_number", { length: 20 }),
  address: text("address"),
  donationType: varchar("donation_type", { length: 100 }), // food, money, services
  totalDonated: decimal("total_donated", { precision: 12, scale: 2 }).default("0"),
  isActive: boolean("is_active").notNull().default(true),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// ─── Distributions ─────────────────────────────────────────
export const distributions = pgTable("distributions", {
  id: serial("id").primaryKey(),
  cardNumber: varchar("card_number", { length: 50 }).notNull(),
  familyId: integer("family_id").notNull(),
  distributionDate: timestamp("distribution_date").notNull().defaultNow(),
  itemsDistributed: text("items_distributed").notNull(),
  quantity: integer("quantity").notNull().default(1),
  distributedBy: varchar("distributed_by", { length: 255 }).notNull(),
  distributionPoint: varchar("distribution_point", { length: 255 }).notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ─── SMS Messages ──────────────────────────────────────────
export const smsMessages = pgTable("sms_messages", {
  id: serial("id").primaryKey(),
  phoneNumber: varchar("phone_number", { length: 20 }).notNull(),
  message: text("message").notNull(),
  status: varchar("status", { length: 50 }).notNull().default("pending"), // pending, sent, failed
  sentAt: timestamp("sent_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ─── Schools / Projects ────────────────────────────────────
export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  projectName: varchar("project_name", { length: 255 }).notNull(),
  projectType: varchar("project_type", { length: 100 }).notNull(), // school, vocational_center, community
  location: varchar("location", { length: 255 }).notNull(),
  county: varchar("county", { length: 100 }),
  description: text("description").notNull(),
  budget: decimal("budget", { precision: 12, scale: 2 }),
  raisedAmount: decimal("raised_amount", { precision: 12, scale: 2 }).default("0"),
  targetBeneficiaries: integer("target_beneficiaries"),
  status: varchar("status", { length: 50 }).notNull().default("planning"), // planning, ongoing, completed
  startDate: date("start_date"),
  expectedCompletion: date("expected_completion"),
  imageUrl: varchar("image_url", { length: 500 }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// ─── Volunteers ────────────────────────────────────────────
export const volunteers = pgTable("volunteers", {
  id: serial("id").primaryKey(),
  fullName: varchar("full_name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }),
  phoneNumber: varchar("phone_number", { length: 20 }).notNull(),
  role: varchar("role", { length: 100 }).notNull(),
  location: varchar("location", { length: 255 }),
  isActive: boolean("is_active").notNull().default(true),
  joinedDate: date("joined_date").notNull().defaultNow(),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Export all tables
export const schema = {
  families,
  pickupCards,
  donors,
  distributions,
  smsMessages,
  projects,
  volunteers,
};
