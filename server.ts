import express, { type Request, type Response } from 'express';
import path from 'node:path';
import dotenv from 'dotenv';
import { asc, desc, eq } from 'drizzle-orm';
import { z } from 'zod';
import { createServer as createViteServer } from 'vite';
import { db } from './src/db/index.ts';
import {
  categories,
  consultations,
  enquiries,
  projects,
  studioSettings,
  users,
} from './src/db/schema.ts';
import { ensureSeeded } from './src/db/seed.ts';
import {
  hashPassword,
  signSessionToken,
  timingSafeStringEqual,
  verifyPassword,
} from './src/lib/auth-crypto.ts';
import { requireAdmin, type AuthRequest } from './src/middleware/auth.ts';

dotenv.config();

const app = express();
const PORT = Number(process.env['PORT'] || 3000);

app.disable('x-powered-by');
app.use(express.json({ limit: '4mb' }));

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function isSafeImageUrl(url: string): boolean {
  if (!url) return false;
  if (url.startsWith('/src/assets/')) return true;
  if (/^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(url)) {
    return url.length <= 2_800_000;
  }
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

const safeUrlSchema = z
  .string()
  .min(1)
  .max(2_900_000)
  .refine(isSafeImageUrl, 'Invalid or unsupported image URL format.');

const projectBodySchema = z.object({
  title: z.string().trim().min(2).max(120),
  categoryId: z.number().int().positive().nullable().optional(),
  categoryName: z.string().trim().min(2).max(80),
  location: z.string().trim().min(2).max(120),
  year: z.string().trim().regex(/^\d{4}$/, 'Year must be 4 digits.'),
  areaSqm: z.string().trim().max(40).optional().default(''),
  client: z.string().trim().max(120).optional().default('Private Commission'),
  shortDescription: z.string().trim().min(10).max(500),
  concept: z.string().trim().min(10).max(2500),
  materials: z.string().trim().min(3).max(800),
  coverImage: safeUrlSchema,
  galleryImages: z.array(safeUrlSchema).max(12).optional().default([]),
  featured: z.boolean().optional().default(false),
  status: z.enum(['published', 'draft']).optional().default('published'),
  sortOrder: z.number().int().min(0).max(999).optional().default(10),
});

const enquirySchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().max(40).optional().default(''),
  projectType: z.string().trim().min(2).max(100),
  estimatedBudget: z.string().trim().max(80).optional().default('Undisclosed'),
  projectLocation: z.string().trim().max(140).optional().default(''),
  message: z.string().trim().min(10).max(3000),
  website: z.string().optional().default(''), // honeypot
});

const consultationSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().max(40).optional().default(''),
  meetingType: z.enum(['Studio Visit', 'Video Call', 'Site Walkthrough']),
  preferredDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Select a valid date.'),
  timeSlot: z.string().trim().min(3).max(30),
  projectBrief: z.string().trim().max(2000).optional().default(''),
  website: z.string().optional().default(''), // honeypot
});

const settingsSchema = z.object({
  studioName: z.string().trim().min(1).max(60),
  tagline: z.string().trim().min(2).max(160),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(4).max(40),
  address: z.string().trim().min(4).max(200),
  city: z.string().trim().min(2).max(120),
  instagramUrl: z.string().trim().url().or(z.literal('')),
  linkedinUrl: z.string().trim().url().or(z.literal('')),
  pinterestUrl: z.string().trim().url().or(z.literal('')),
  foundedYear: z.string().trim().regex(/^\d{4}$/),
  completedProjects: z.string().trim().min(1).max(12),
  awardsWon: z.string().trim().min(1).max(12),
  countriesServed: z.string().trim().min(1).max(12),
});

// --------------- PUBLIC ROUTES ---------------

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

app.get('/api/bootstrap', async (_req: Request, res: Response) => {
  try {
    await ensureSeeded();
    const [catRows, projectRows, settingsRows] = await Promise.all([
      db.select().from(categories).orderBy(asc(categories.sortOrder), asc(categories.name)),
      db
        .select()
        .from(projects)
        .where(eq(projects.status, 'published'))
        .orderBy(asc(projects.sortOrder), desc(projects.createdAt)),
      db.select().from(studioSettings).limit(1),
    ]);

    res.json({
      categories: catRows,
      projects: projectRows,
      settings: settingsRows[0] ?? null,
    });
  } catch (error) {
    console.error('Bootstrap query failed:', error);
    res.status(500).json({ error: 'Unable to load studio data right now.' });
  }
});

app.get('/api/projects', async (req: Request, res: Response) => {
  try {
    await ensureSeeded();
    const categoryParam =
      typeof req.query['category'] === 'string' ? req.query['category'].trim() : '';
    const rows =
      categoryParam && categoryParam !== 'All'
        ? await db
            .select()
            .from(projects)
            .where(eq(projects.categoryName, categoryParam))
            .orderBy(asc(projects.sortOrder), desc(projects.createdAt))
        : await db
            .select()
            .from(projects)
            .where(eq(projects.status, 'published'))
            .orderBy(asc(projects.sortOrder), desc(projects.createdAt));

    res.json({
      projects: rows.filter((p) => p.status === 'published'),
    });
  } catch (error) {
    console.error('Projects list query failed:', error);
    res.status(500).json({ error: 'Unable to load projects.' });
  }
});

app.get('/api/projects/:slug', async (req: Request, res: Response) => {
  try {
    await ensureSeeded();
    const slug = String(req.params['slug'] || '').trim();
    const rows = await db
      .select()
      .from(projects)
      .where(eq(projects.slug, slug))
      .limit(1);

    const project = rows[0];
    if (!project || project.status !== 'published') {
      res.status(404).json({ error: 'Project not found.' });
      return;
    }
    res.json({ project });
  } catch (error) {
    console.error('Project detail query failed:', error);
    res.status(500).json({ error: 'Unable to load project details.' });
  }
});

app.post('/api/enquiries', async (req: Request, res: Response) => {
  try {
    const parsed = enquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Please check all required fields.',
      });
      return;
    }
    // Silent spam trap for bots filling honeypot field
    if (parsed.data.website.length > 0) {
      res.status(201).json({ ok: true, id: 0 });
      return;
    }

    const inserted = await db
      .insert(enquiries)
      .values({
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        phone: parsed.data.phone,
        projectType: parsed.data.projectType,
        estimatedBudget: parsed.data.estimatedBudget,
        projectLocation: parsed.data.projectLocation,
        message: parsed.data.message,
        status: 'new',
      })
      .returning({ id: enquiries.id });

    res.status(201).json({
      ok: true,
      id: inserted[0]?.id,
      message: 'Your enquiry has been received. Our partners respond within two business days.',
    });
  } catch (error) {
    console.error('Create enquiry failed:', error);
    res.status(500).json({ error: 'Unable to submit enquiry. Please try again.' });
  }
});

app.post('/api/consultations', async (req: Request, res: Response) => {
  try {
    const parsed = consultationSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Please check your booking details.',
      });
      return;
    }
    if (parsed.data.website.length > 0) {
      res.status(201).json({ ok: true, booking: { id: 0 } });
      return;
    }

    const inserted = await db
      .insert(consultations)
      .values({
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        phone: parsed.data.phone,
        meetingType: parsed.data.meetingType,
        preferredDate: parsed.data.preferredDate,
        timeSlot: parsed.data.timeSlot,
        projectBrief: parsed.data.projectBrief,
        status: 'pending',
      })
      .returning();

    res.status(201).json({
      ok: true,
      booking: inserted[0],
      message: 'Consultation requested successfully.',
    });
  } catch (error) {
    console.error('Create consultation failed:', error);
    res.status(500).json({ error: 'Unable to book consultation right now.' });
  }
});

app.get('/api/consultations/availability', async (req: Request, res: Response) => {
  try {
    const date =
      typeof req.query['date'] === 'string' ? req.query['date'].trim() : '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      res.json({ bookedSlots: [] });
      return;
    }
    const rows = await db
      .select({ timeSlot: consultations.timeSlot, status: consultations.status })
      .from(consultations)
      .where(eq(consultations.preferredDate, date));

    const bookedSlots = rows
      .filter((r) => r.status !== 'cancelled')
      .map((r) => r.timeSlot);

    res.json({ bookedSlots });
  } catch (error) {
    console.error('Availability lookup failed:', error);
    res.status(500).json({ error: 'Unable to check slot availability.' });
  }
});

// --------------- AUTH ROUTES ---------------

app.get('/api/auth/status', async (_req: Request, res: Response) => {
  try {
    const envPasswordSet = Boolean(process.env['ADMIN_PASSWORD']?.trim());
    const adminRows = await db
      .select({ id: users.id, passwordHash: users.passwordHash })
      .from(users)
      .where(eq(users.role, 'admin'));

    const hasClaimedPassword = adminRows.some((u) => Boolean(u.passwordHash));
    res.json({
      envConfigured: envPasswordSet,
      canClaimInitialAdmin: !envPasswordSet && !hasClaimedPassword,
    });
  } catch (error) {
    console.error('Auth status check failed:', error);
    res.status(500).json({ error: 'Unable to check authentication status.' });
  }
});

app.post('/api/auth/claim-admin', async (req: Request, res: Response) => {
  try {
    const envPasswordSet = Boolean(process.env['ADMIN_PASSWORD']?.trim());
    if (envPasswordSet) {
      res.status(403).json({
        error: 'Environment administrator credentials are already active.',
      });
      return;
    }

    const adminRows = await db
      .select({ id: users.id, passwordHash: users.passwordHash })
      .from(users)
      .where(eq(users.role, 'admin'));
    if (adminRows.some((u) => Boolean(u.passwordHash))) {
      res.status(403).json({
        error: 'An administrator password has already been claimed.',
      });
      return;
    }

    const schema = z.object({
      name: z.string().trim().min(2).max(100),
      email: z.string().trim().email().max(160),
      password: z.string().min(8, 'Password must be at least 8 characters.').max(128),
    });

    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid setup fields.',
      });
      return;
    }

    const normalizedEmail = parsed.data.email.toLowerCase();
    const passwordHash = await hashPassword(parsed.data.password);

    const existing = await db
      .select()
      .from(users)
      .where(eq(users.email, normalizedEmail))
      .limit(1);

    let adminRecord;
    if (existing[0]) {
      const updated = await db
        .update(users)
        .set({
          name: parsed.data.name,
          role: 'admin',
          passwordHash,
        })
        .where(eq(users.id, existing[0].id))
        .returning();
      adminRecord = updated[0]!;
    } else {
      const inserted = await db
        .insert(users)
        .values({
          uid: `local:${normalizedEmail}`,
          email: normalizedEmail,
          name: parsed.data.name,
          role: 'admin',
          passwordHash,
        })
        .returning();
      adminRecord = inserted[0]!;
    }

    const token = signSessionToken({
      userId: adminRecord.id,
      email: adminRecord.email,
      name: adminRecord.name,
      role: adminRecord.role,
    });

    res.status(201).json({
      token,
      user: {
        id: adminRecord.id,
        email: adminRecord.email,
        name: adminRecord.name,
        role: adminRecord.role,
        source: 'session',
      },
    });
  } catch (error) {
    console.error('Claim admin failed:', error);
    res.status(500).json({ error: 'Unable to initialize administrator account.' });
  }
});

app.post('/api/auth/login', async (req: Request, res: Response) => {
  try {
    const schema = z.object({
      email: z.string().trim().min(3).max(160),
      password: z.string().min(1, 'Password is required.').max(128),
    });

    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Please enter your email and password.',
      });
      return;
    }

    const normalizedEmail = parsed.data.email.toLowerCase();
    const envAdminPassword = process.env['ADMIN_PASSWORD']?.trim();
    const envAdminEmail = (process.env['ADMIN_EMAIL'] || '').toLowerCase().trim();

    // Env override takes precedence when configured
    if (envAdminPassword) {
      const emailMatches =
        !envAdminEmail || timingSafeStringEqual(normalizedEmail, envAdminEmail);
      const passMatches = timingSafeStringEqual(parsed.data.password, envAdminPassword);
      if (emailMatches && passMatches) {
        const token = signSessionToken({
          userId: 0,
          email: envAdminEmail || normalizedEmail,
          name: 'Studio Principal',
          role: 'admin',
        });
        res.json({
          token,
          user: {
            email: envAdminEmail || normalizedEmail,
            name: 'Studio Principal',
            role: 'admin',
            source: 'session',
          },
        });
        return;
      }
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const rows = await db
      .select()
      .from(users)
      .where(eq(users.email, normalizedEmail))
      .limit(1);

    const user = rows[0];
    if (!user || !user.passwordHash) {
      res.status(401).json({
        error: 'Invalid credentials or this account uses Google Sign-In.',
      });
      return;
    }

    const valid = await verifyPassword(parsed.data.password, user.passwordHash);
    if (!valid) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    if (user.role !== 'admin' && user.role !== 'editor') {
      res.status(403).json({ error: 'This account does not have admin privileges.' });
      return;
    }

    const token = signSessionToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        source: 'session',
      },
    });
  } catch (error) {
    console.error('Login failed:', error);
    res.status(500).json({ error: 'Unable to sign in right now. Please try again.' });
  }
});

app.get('/api/auth/me', requireAdmin, (req: AuthRequest, res: Response) => {
  res.json({ user: req.authUser });
});

// --------------- PROTECTED ADMIN ROUTES ---------------

app.get('/api/admin/overview', requireAdmin, async (_req: AuthRequest, res: Response) => {
  try {
    await ensureSeeded();
    const [projectRows, categoryRows, enquiryRows, consultationRows, settingsRows] =
      await Promise.all([
        db
          .select()
          .from(projects)
          .orderBy(asc(projects.sortOrder), desc(projects.createdAt)),
        db
          .select()
          .from(categories)
          .orderBy(asc(categories.sortOrder), asc(categories.name)),
        db.select().from(enquiries).orderBy(desc(enquiries.createdAt)),
        db.select().from(consultations).orderBy(desc(consultations.createdAt)),
        db.select().from(studioSettings).limit(1),
      ]);

    res.json({
      projects: projectRows,
      categories: categoryRows,
      enquiries: enquiryRows,
      consultations: consultationRows,
      settings: settingsRows[0] ?? null,
    });
  } catch (error) {
    console.error('Admin overview failed:', error);
    res.status(500).json({ error: 'Unable to load dashboard records.' });
  }
});

app.post('/api/admin/projects', requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const parsed = projectBodySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid project data.',
      });
      return;
    }

    const baseSlug = slugify(parsed.data.title) || `project-${Date.now()}`;
    const existingSlug = await db
      .select({ id: projects.id })
      .from(projects)
      .where(eq(projects.slug, baseSlug))
      .limit(1);
    const slug = existingSlug.length > 0 ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    let categoryId = parsed.data.categoryId ?? null;
    if (!categoryId) {
      const cat = await db
        .select({ id: categories.id })
        .from(categories)
        .where(eq(categories.name, parsed.data.categoryName))
        .limit(1);
      categoryId = cat[0]?.id ?? null;
    }

    const gallery =
      parsed.data.galleryImages.length > 0
        ? parsed.data.galleryImages
        : [parsed.data.coverImage];

    const inserted = await db
      .insert(projects)
      .values({
        slug,
        title: parsed.data.title,
        categoryId,
        categoryName: parsed.data.categoryName,
        location: parsed.data.location,
        year: parsed.data.year,
        areaSqm: parsed.data.areaSqm,
        client: parsed.data.client,
        shortDescription: parsed.data.shortDescription,
        concept: parsed.data.concept,
        materials: parsed.data.materials,
        coverImage: parsed.data.coverImage,
        galleryImages: gallery,
        featured: parsed.data.featured,
        status: parsed.data.status,
        sortOrder: parsed.data.sortOrder,
      })
      .returning();

    res.status(201).json({ project: inserted[0] });
  } catch (error) {
    console.error('Create project failed:', error);
    res.status(500).json({ error: 'Unable to create project.' });
  }
});

app.put('/api/admin/projects/:id', requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params['id']);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid project ID.' });
      return;
    }

    const parsed = projectBodySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid project data.',
      });
      return;
    }

    const gallery =
      parsed.data.galleryImages.length > 0
        ? parsed.data.galleryImages
        : [parsed.data.coverImage];

    const updated = await db
      .update(projects)
      .set({
        title: parsed.data.title,
        categoryName: parsed.data.categoryName,
        location: parsed.data.location,
        year: parsed.data.year,
        areaSqm: parsed.data.areaSqm,
        client: parsed.data.client,
        shortDescription: parsed.data.shortDescription,
        concept: parsed.data.concept,
        materials: parsed.data.materials,
        coverImage: parsed.data.coverImage,
        galleryImages: gallery,
        featured: parsed.data.featured,
        status: parsed.data.status,
        sortOrder: parsed.data.sortOrder,
        updatedAt: new Date(),
      })
      .where(eq(projects.id, id))
      .returning();

    if (!updated[0]) {
      res.status(404).json({ error: 'Project not found.' });
      return;
    }

    res.json({ project: updated[0] });
  } catch (error) {
    console.error('Update project failed:', error);
    res.status(500).json({ error: 'Unable to update project.' });
  }
});

app.delete('/api/admin/projects/:id', requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params['id']);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid project ID.' });
      return;
    }
    const deleted = await db
      .delete(projects)
      .where(eq(projects.id, id))
      .returning({ id: projects.id });

    if (!deleted[0]) {
      res.status(404).json({ error: 'Project not found.' });
      return;
    }
    res.json({ ok: true, id: deleted[0].id });
  } catch (error) {
    console.error('Delete project failed:', error);
    res.status(500).json({ error: 'Unable to delete project.' });
  }
});

app.post('/api/admin/categories', requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const schema = z.object({
      name: z.string().trim().min(2).max(60),
      description: z.string().trim().max(240).optional().default(''),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Category name is required.',
      });
      return;
    }
    const slug = slugify(parsed.data.name);
    const inserted = await db
      .insert(categories)
      .values({
        name: parsed.data.name,
        slug,
        description: parsed.data.description,
        sortOrder: 10,
      })
      .returning();

    res.status(201).json({ category: inserted[0] });
  } catch (error) {
    console.error('Create category failed:', error);
    res.status(500).json({ error: 'Category already exists or could not be created.' });
  }
});

app.delete('/api/admin/categories/:id', requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params['id']);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid category ID.' });
      return;
    }
    await db.delete(categories).where(eq(categories.id, id));
    res.json({ ok: true, id });
  } catch (error) {
    console.error('Delete category failed:', error);
    res.status(500).json({ error: 'Unable to delete category.' });
  }
});

app.patch('/api/admin/enquiries/:id', requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params['id']);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid enquiry ID.' });
      return;
    }
    const schema = z.object({
      status: z.enum(['new', 'reviewed', 'replied', 'archived']),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid status value.' });
      return;
    }
    const updated = await db
      .update(enquiries)
      .set({ status: parsed.data.status })
      .where(eq(enquiries.id, id))
      .returning();
    if (!updated[0]) {
      res.status(404).json({ error: 'Enquiry not found.' });
      return;
    }
    res.json({ enquiry: updated[0] });
  } catch (error) {
    console.error('Update enquiry failed:', error);
    res.status(500).json({ error: 'Unable to update enquiry status.' });
  }
});

app.delete('/api/admin/enquiries/:id', requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params['id']);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid enquiry ID.' });
      return;
    }
    await db.delete(enquiries).where(eq(enquiries.id, id));
    res.json({ ok: true, id });
  } catch (error) {
    console.error('Delete enquiry failed:', error);
    res.status(500).json({ error: 'Unable to delete enquiry.' });
  }
});

app.patch('/api/admin/consultations/:id', requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params['id']);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid booking ID.' });
      return;
    }
    const schema = z.object({
      status: z.enum(['pending', 'confirmed', 'completed', 'cancelled']),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid status value.' });
      return;
    }
    const updated = await db
      .update(consultations)
      .set({ status: parsed.data.status })
      .where(eq(consultations.id, id))
      .returning();
    if (!updated[0]) {
      res.status(404).json({ error: 'Consultation booking not found.' });
      return;
    }
    res.json({ consultation: updated[0] });
  } catch (error) {
    console.error('Update consultation failed:', error);
    res.status(500).json({ error: 'Unable to update booking status.' });
  }
});

app.delete('/api/admin/consultations/:id', requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params['id']);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid booking ID.' });
      return;
    }
    await db.delete(consultations).where(eq(consultations.id, id));
    res.json({ ok: true, id });
  } catch (error) {
    console.error('Delete consultation failed:', error);
    res.status(500).json({ error: 'Unable to delete consultation.' });
  }
});

app.put('/api/admin/settings', requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const parsed = settingsSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Please check studio settings fields.',
      });
      return;
    }
    const existing = await db.select().from(studioSettings).limit(1);
    let saved;
    if (existing[0]) {
      const updated = await db
        .update(studioSettings)
        .set({ ...parsed.data, updatedAt: new Date() })
        .where(eq(studioSettings.id, existing[0].id))
        .returning();
      saved = updated[0];
    } else {
      const inserted = await db
        .insert(studioSettings)
        .values(parsed.data)
        .returning();
      saved = inserted[0];
    }
    res.json({ settings: saved });
  } catch (error) {
    console.error('Update settings failed:', error);
    res.status(500).json({ error: 'Unable to save studio settings.' });
  }
});

// --------------- VITE MIDDLEWARE / STATIC SERVING ---------------

async function startServer() {
  const isProd = process.env['NODE_ENV'] === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      appType: 'spa',
    });
    // Prevent Vite's dev client from opening a WebSocket in middleware mode
    // when HMR is disabled, eliminating unhandled "WebSocket closed without opened." rejections.
    app.get('/@vite/client', async (_req: Request, res: Response, next) => {
      try {
        const result = await vite.transformRequest('/@vite/client');
        if (!result) {
          next();
          return;
        }
        const patched = result.code.replace(
          /wsTransport\.connect\(handlers\)/g,
          'Promise.resolve()',
        );
        res.type('application/javascript').send(patched);
      } catch (err) {
        next(err);
      }
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ARCHÉ server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start ARCHÉ server:', err);
  process.exit(1);
});
