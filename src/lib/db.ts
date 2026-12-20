import fs from "node:fs";
import path from "node:path";
import type { DatabaseSync as DatabaseSyncType } from "node:sqlite";
import { getDataDir } from "@/lib/storage-paths";

const DATA_DIR = getDataDir();
const DB_PATH = path.join(DATA_DIR, "vaishakhi.db");

export interface CollectionItem {
  id: number;
  slug: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  image_url: string;
  is_featured: number;
  is_published: number;
  sort_order: number;
  created_at: string;
}

export interface ServiceItem {
  id: number;
  category: "stitching" | "maggam" | "materials";
  title: string;
  description: string;
  badge: string;
  image_url: string;
  is_active: number;
  sort_order: number;
  created_at: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image_url: string;
  media_type: "image" | "video";
  mime_type: string;
  file_size: number;
  alt_text: string;
  display_order: number;
  storage_path: string;
  source_type: "editorial" | "boutique" | "google_places";
  caption: string;
  source_website: string;
  photographer: string;
  license_info: string;
  approval_status: "approved" | "pending" | "rejected";
  is_featured: number;
  is_published: number;
  uploaded_by: string;
  created_at: string;
  updated_at: string;
}

export interface AppointmentItem {
  id: number;
  customer_name: string;
  mobile: string;
  service: string;
  preferred_date: string;
  preferred_time: string;
  requirements: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  created_at: string;
}

export interface EnquiryItem {
  id: number;
  customer_name: string;
  mobile: string;
  email: string;
  subject: string;
  message: string;
  status: "new" | "replied" | "closed";
  created_at: string;
}

export interface TestimonialItem {
  id: number;
  customer_name: string;
  location: string;
  service: string;
  rating: number;
  quote: string;
  is_verified: number;
  created_at: string;
}

export interface BusinessSettingsMap {
  business_name: string;
  tagline: string;
  brand_promise: string;
  phone: string;
  whatsapp: string;
  address: string;
  working_hours: string;
  closing_note: string;
  announcement: string;
  google_place_id: string;
  hero_headline: string;
  hero_description: string;
  seo_title: string;
  seo_description: string;
}

export interface GoogleReviewData {
  name: string;
  relativePublishTimeDescription: string;
  rating: number;
  text: string;
  originalTextLanguage?: string;
  translated?: boolean;
  authorName: string;
  authorUri?: string;
  authorPhotoUri?: string;
  publishTime?: string;
  googleMapsUri?: string;
}

export interface GooglePhotoData {
  name: string;
  widthPx: number;
  heightPx: number;
  authorAttributions: Array<{
    displayName: string;
    uri?: string;
    photoUri?: string;
  }>;
  googleMapsUri?: string;
}

export interface GooglePlacesCache {
  place_id: string;
  business_name: string;
  formatted_address: string;
  phone_number: string;
  rating: number | null;
  user_rating_count: number | null;
  google_maps_uri: string;
  reviews: GoogleReviewData[];
  photos: GooglePhotoData[];
  last_synced_at: string | null;
  last_error: string | null;
}

export interface UploadSession {
  upload_id: string;
  file_name: string;
  media_type: "image" | "video";
  mime_type: string;
  total_size: number;
  chunk_size: number;
  total_chunks: number;
  uploaded_chunks: number[];
  temp_path: string;
  title: string;
  category: string;
  caption: string;
  source_website: string;
  photographer: string;
  license_info: string;
  is_featured: number;
  status: "in_progress" | "completed" | "aborted";
  created_at: string;
}

interface MemoryStore {
  collections: CollectionItem[];
  services: ServiceItem[];
  gallery: GalleryItem[];
  appointments: AppointmentItem[];
  enquiries: EnquiryItem[];
  testimonials: TestimonialItem[];
  settings: BusinessSettingsMap;
  googleCache: GooglePlacesCache | null;
  uploadSessions: Map<string, UploadSession>;
  nextId: number;
}

declare global {
  var __vaishakhiDb: DatabaseSyncType | null | undefined;
  var __vaishakhiSqliteChecked: boolean | undefined;
  var __vaishakhiMemory: MemoryStore | undefined;
}

const DEFAULT_SETTINGS: BusinessSettingsMap = {
  business_name: "Vaishakhi Boutique",
  tagline: "Where Your Style Meets Perfect Craftsmanship.",
  brand_promise: "Your Dream Design. Our Expert Craftsmanship.",
  phone: "+91 88860 78899",
  whatsapp: "918886078899",
  address: "Akkayyapalem, Visakhapatnam, Andhra Pradesh 530016, India",
  working_hours: "Daily from 10:00 AM onwards",
  closing_note:
    "Closing hours subject to confirmation — please call or WhatsApp before visiting late evening.",
  announcement: "ALL MODELS OF STITCHING AVAILABLE!",
  google_place_id: "",
  hero_headline: "Elegance Tailored to Your Style.",
  hero_description:
    "Discover beautiful designer collections, personalized stitching and exquisite fashion craftsmanship at Vaishakhi Boutique.",
  seo_title:
    "Vaishakhi Boutique | Designer Boutique & Custom Stitching in Akkayyapalem, Visakhapatnam",
  seo_description:
    "Vaishakhi Boutique in Akkayyapalem, Visakhapatnam — Designer sarees, half sarees, model blouses, bridal maggam work, machine embroidery, birthday frocks & bespoke custom stitching.",
};

const SEED_COLLECTIONS: Array<[string, string, string, string, string[], string, number, number]> = [
  [
    "half-sarees",
    "Half Sarees",
    "Half Sarees",
    "Graceful traditional and contemporary langa voni ensembles crafted with rich silk borders, custom colour palettes, and tailored blouses.",
    ["Custom silk & tissue drapes", "Tailored maggam or designer blouse", "Perfect festive & bridal-shower fit"],
    "/images/col-half-saree.jpg",
    1,
    1,
  ],
  [
    "designer-sarees",
    "Designer Sarees",
    "Designer Sarees",
    "Curated luxury sarees featuring delicate handwork, refined borders, and effortless silhouettes for weddings, receptions, and celebrations.",
    ["Handpicked designer weaves", "Optional saree pre-pleating", "Coordinated custom blouse stitching"],
    "/images/about-atelier.jpg",
    1,
    2,
  ],
  [
    "jewellery-accessories",
    "Jewellery & Accessories",
    "Jewellery and Accessories",
    "Curated statement jewellery, bridal accents, and handcrafted boutique accessories designed to complete your traditional or modern look.",
    ["Kundan & temple-inspired pieces", "Handcrafted blouse tassels & latkans", "Occasion-matched styling"],
    "/images/col-jewellery.jpg",
    1,
    3,
  ],
  [
    "designer-dresses",
    "Designer Dresses",
    "Designer Dresses",
    "Bespoke anarkalis, Indo-western gowns, and festive ethnic dresses tailored to your exact measurements and personal aesthetic.",
    ["Made-to-measure silhouettes", "Custom necklines & sleeve detailing", "Flattering drape & finish"],
    "/images/col-designer-dress.jpg",
    1,
    4,
  ],
  [
    "birthday-frocks",
    "Birthday Frocks",
    "Birthday Frocks",
    "Enchanting custom-stitched birthday frocks and occasionwear for girls, crafted with soft linings, delicate embroidery, and celebratory flair.",
    ["Skin-friendly soft inner linings", "Custom themes & pastel palettes", "Mother-daughter twinning options"],
    "/images/col-birthday-frock.jpg",
    1,
    5,
  ],
  [
    "model-blouses",
    "Model Blouses",
    "Model Blouses",
    "Signature designer and bridal model blouses with sculpted necklines, padded support, piping, and intricate handwork finishes.",
    ["All models & neck patterns", "Precision dart & shoulder fit", "Maggam & embroidery ready"],
    "/images/col-model-blouse.jpg",
    1,
    6,
  ],
  [
    "exclusive-dress-designs",
    "Exclusive Dress Designs",
    "Exclusive Dress Designs",
    "One-of-a-kind boutique silhouettes created from your dream reference or our in-house sketches with meticulous craftsmanship.",
    ["Personalized design consultation", "Custom fabric & trim pairing", "Artisanal finishing details"],
    "/images/col-designer-dress.jpg",
    1,
    7,
  ],
  [
    "latest-saree-designs",
    "Latest Saree Designs",
    "Latest Saree Designs",
    "Fresh seasonal arrivals in organza, tissue, soft silk, and contemporary drapes curated for modern Visakhapatnam wardrobes.",
    ["Latest festive & party arrivals", "Lightweight & rich drape options", "Complete styling support"],
    "/images/col-half-saree.jpg",
    1,
    8,
  ],
];

const SEED_SERVICES: Array<["stitching" | "maggam" | "materials", string, string, string, number]> = [
  ["stitching", "Saree Pre-Pleating", "Crisp, ironed, and neatly pinned box-folded saree pre-pleating so you can drape effortlessly in minutes.", "Popular", 1],
  ["stitching", "All Types of Blouse Stitching", "From classic princess-cut and katori to modern boat-neck, halter, and collared blouses tailored to your exact fit.", "All Models", 2],
  ["stitching", "Designer Blouse Stitching", "Statement bridal and festive blouses featuring custom back cutouts, potli buttons, tassels, and structured support.", "Signature", 3],
  ["stitching", "Custom Dress Stitching", "Bespoke ethnic and contemporary dresses stitched from your fabric or boutique dress materials with clean internal finishing.", "", 4],
  ["stitching", "Bridal Outfit Stitching", "Dedicated bridal tailoring for lehengas, bridal blouses, reception gowns, and muhurtham ensembles with trial fittings.", "Bridal", 5],
  ["stitching", "Party Wear Stitching", "Elegant evening gowns, shararas, and Indo-western outfits crafted for receptions, sangeets, and celebrations.", "", 6],
  ["stitching", "Traditional Outfit Stitching", "Half sarees, langa vonis, pattu pavadais, and classic salwar suits stitched with authentic proportions.", "", 7],
  ["stitching", "Modern Dress Stitching", "Contemporary silhouettes, co-ord sets, kurtis, and fusion wear tailored with crisp seams and comfortable drape.", "", 8],
  ["stitching", "Custom Fitting and Alterations", "Precision resizing, sleeve adjustments, fall-pico finishing, and silhouette refinements for existing garments.", "", 9],
  ["stitching", "All Models Stitching Available", "Bring your own inspiration photo or sketch — our master tailors bring every model and pattern to life.", "All Models", 10],
  ["maggam", "Traditional Maggam Work", "Intricate hand-worked zardosi, kasab, and silk-thread motifs crafted on traditional wooden aari frames.", "Handcrafted", 1],
  ["maggam", "Designer Maggam Work", "Contemporary bridal and festive maggam compositions using pearls, cut-dana, kundans, and subtle metallic accents.", "Signature", 2],
  ["maggam", "Maggam Work Materials", "Quality beads, zari threads, stones, kundans, and embroidery essentials curated for boutique artisans and enthusiasts.", "", 3],
  ["maggam", "Machine Embroidery", "Fine multi-needle computerized embroidery with neat floral, paisley, and geometric motifs for blouses and kurtis.", "", 4],
  ["maggam", "Custom Embroidery Designs", "Personalized motifs, bridal initials, temple borders, and theme-based embroidery tailored to your outfit.", "Custom", 5],
  ["maggam", "Blouse Embroidery", "Neckline, sleeve, and back-panel embroidery thoughtfully mapped to your blouse measurements before cutting.", "", 6],
  ["maggam", "Bridal Embroidery Designs", "Heirloom-grade bridal maggam work with rich detailing designed to photograph beautifully on your wedding day.", "Bridal", 7],
  ["materials", "Stitching Materials", "Linings, canvas, hooks, piping cords, padding, and tailoring essentials selected for durable, comfortable finishing.", "", 1],
  ["materials", "Dress Materials", "Curated unstitched salwar sets, festive fabrics, and coordinated dupattas ready for custom boutique stitching.", "", 2],
  ["materials", "Designer Accessories", "Handcrafted blouse latkans, potli bags, statement jewellery, and finishing accents to elevate every ensemble.", "", 3],
  ["materials", "Dry Cleaning Services", "Gentle, fabric-safe dry cleaning and steam care for silk sarees, bridal wear, and embroidered designer garments.", "Care", 4],
];

const SEED_GALLERY: Array<[string, string, string, string]> = [
  ["Kanjeevaram Silk Half Saree", "Half Sarees", "/images/col-half-saree.jpg", "Warm ivory and dusty rose silk half saree with antique gold zari weave."],
  ["Boutique Atelier & Saree Curation", "Boutique Interior", "/images/about-atelier.jpg", "Curated bridal blouses and silk sarees inside the boutique atelier."],
  ["Rose Gold Maggam Model Blouse", "Maggam Work", "/images/col-model-blouse.jpg", "Intricate pearl, kundan, and zardosi maggam handwork with sculpted back neckline."],
  ["Blush Tulle Birthday Frock", "Birthday Frocks", "/images/col-birthday-frock.jpg", "Bespoke blush tulle and embroidered raw silk birthday frock."],
  ["Ivory Zardosi Anarkali Gown", "Designer Dresses", "/images/col-designer-dress.jpg", "Floor-length silk georgette designer dress with fine gold yoke embroidery."],
  ["Kundan Bridal Jewellery Flatlay", "Jewellery and Accessories", "/images/col-jewellery.jpg", "Kundan and antique gold bridal necklace with pearl drops and jhumkas."],
];

function getMemoryStore(): MemoryStore {
  if (globalThis.__vaishakhiMemory) return globalThis.__vaishakhiMemory;
  const now = new Date().toISOString();
  const store: MemoryStore = {
    collections: SEED_COLLECTIONS.map((c, idx) => ({
      id: idx + 1,
      slug: c[0],
      title: c[1],
      category: c[2],
      description: c[3],
      highlights: c[4],
      image_url: c[5],
      is_featured: c[6],
      is_published: 1,
      sort_order: c[7],
      created_at: now,
    })),
    services: SEED_SERVICES.map((s, idx) => ({
      id: idx + 1,
      category: s[0],
      title: s[1],
      description: s[2],
      badge: s[3],
      image_url: "",
      is_active: 1,
      sort_order: s[4],
      created_at: now,
    })),
    gallery: SEED_GALLERY.map((g, idx) => ({
      id: idx + 1,
      title: g[0],
      category: g[1],
      image_url: g[2],
      media_type: "image",
      mime_type: "image/jpeg",
      file_size: 0,
      alt_text: g[0],
      display_order: 0,
      storage_path: "",
      source_type: "editorial",
      caption: g[3],
      source_website: "Vaishakhi Boutique Editorial",
      photographer: "Boutique Editorial Studio",
      license_info: "Original Boutique Showcase Asset",
      approval_status: "approved",
      is_featured: 1,
      is_published: 1,
      uploaded_by: "admin",
      created_at: now,
      updated_at: now,
    })),
    appointments: [],
    enquiries: [],
    testimonials: [],
    settings: { ...DEFAULT_SETTINGS },
    googleCache: null,
    uploadSessions: new Map(),
    nextId: 100,
  };
  globalThis.__vaishakhiMemory = store;
  return store;
}

export function isSqliteAvailable(): boolean {
  return getDb() !== null;
}

function getDb(): DatabaseSyncType | null {
  if (globalThis.__vaishakhiSqliteChecked) {
    return globalThis.__vaishakhiDb ?? null;
  }
  globalThis.__vaishakhiSqliteChecked = true;

  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { DatabaseSync } = require("node:sqlite") as typeof import("node:sqlite");
    let db: DatabaseSyncType;
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      db = new DatabaseSync(DB_PATH);
      db.exec("PRAGMA journal_mode = WAL;");
    } catch {
      db = new DatabaseSync(":memory:");
    }
    db.exec("PRAGMA foreign_keys = ON;");

    db.exec(`
      CREATE TABLE IF NOT EXISTS collections (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        slug TEXT UNIQUE NOT NULL,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        description TEXT NOT NULL,
        highlights TEXT NOT NULL DEFAULT '[]',
        image_url TEXT NOT NULL,
        is_featured INTEGER NOT NULL DEFAULT 1,
        is_published INTEGER NOT NULL DEFAULT 1,
        sort_order INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
      CREATE TABLE IF NOT EXISTS services (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        category TEXT NOT NULL,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        badge TEXT NOT NULL DEFAULT '',
        image_url TEXT NOT NULL DEFAULT '',
        is_active INTEGER NOT NULL DEFAULT 1,
        sort_order INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
      CREATE TABLE IF NOT EXISTS gallery_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        image_url TEXT NOT NULL,
        media_type TEXT NOT NULL DEFAULT 'image',
        mime_type TEXT NOT NULL DEFAULT 'image/jpeg',
        file_size INTEGER NOT NULL DEFAULT 0,
        alt_text TEXT NOT NULL DEFAULT '',
        display_order INTEGER NOT NULL DEFAULT 0,
        storage_path TEXT NOT NULL DEFAULT '',
        source_type TEXT NOT NULL DEFAULT 'editorial',
        caption TEXT NOT NULL DEFAULT '',
        source_website TEXT NOT NULL DEFAULT 'Vaishakhi Boutique Atelier',
        photographer TEXT NOT NULL DEFAULT 'Boutique Editorial Studio',
        license_info TEXT NOT NULL DEFAULT 'Original Boutique Asset',
        approval_status TEXT NOT NULL DEFAULT 'approved',
        is_featured INTEGER NOT NULL DEFAULT 0,
        is_published INTEGER NOT NULL DEFAULT 1,
        uploaded_by TEXT NOT NULL DEFAULT 'admin',
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT ''
      );
      CREATE TABLE IF NOT EXISTS appointments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_name TEXT NOT NULL,
        mobile TEXT NOT NULL,
        service TEXT NOT NULL,
        preferred_date TEXT NOT NULL,
        preferred_time TEXT NOT NULL,
        requirements TEXT NOT NULL DEFAULT '',
        status TEXT NOT NULL DEFAULT 'pending',
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
      CREATE TABLE IF NOT EXISTS enquiries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_name TEXT NOT NULL,
        mobile TEXT NOT NULL,
        email TEXT NOT NULL DEFAULT '',
        subject TEXT NOT NULL,
        message TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'new',
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
      CREATE TABLE IF NOT EXISTS testimonials (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_name TEXT NOT NULL,
        location TEXT NOT NULL DEFAULT 'Visakhapatnam',
        service TEXT NOT NULL DEFAULT '',
        rating INTEGER NOT NULL DEFAULT 5,
        quote TEXT NOT NULL,
        is_verified INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
      CREATE TABLE IF NOT EXISTS business_settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS google_places_cache (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        place_id TEXT NOT NULL DEFAULT '',
        business_name TEXT NOT NULL DEFAULT '',
        formatted_address TEXT NOT NULL DEFAULT '',
        phone_number TEXT NOT NULL DEFAULT '',
        rating REAL,
        user_rating_count INTEGER,
        google_maps_uri TEXT NOT NULL DEFAULT '',
        reviews_json TEXT NOT NULL DEFAULT '[]',
        photos_json TEXT NOT NULL DEFAULT '[]',
        last_synced_at TEXT,
        last_error TEXT
      );
      CREATE TABLE IF NOT EXISTS upload_sessions (
        upload_id TEXT PRIMARY KEY,
        file_name TEXT NOT NULL,
        media_type TEXT NOT NULL,
        mime_type TEXT NOT NULL,
        total_size INTEGER NOT NULL,
        chunk_size INTEGER NOT NULL,
        total_chunks INTEGER NOT NULL,
        uploaded_chunks_json TEXT NOT NULL DEFAULT '[]',
        temp_path TEXT NOT NULL,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        caption TEXT NOT NULL DEFAULT '',
        source_website TEXT NOT NULL DEFAULT 'Vaishakhi Boutique Upload',
        photographer TEXT NOT NULL DEFAULT 'Vaishakhi Boutique',
        license_info TEXT NOT NULL DEFAULT 'Owner-Provided Boutique Asset',
        is_featured INTEGER NOT NULL DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'in_progress',
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
    `);

    migrateColumns(db);
    seedSqlite(db);
    globalThis.__vaishakhiDb = db;
    return db;
  } catch {
    // node:sqlite not available in this runtime (e.g. Node 20 on serverless); fall back to in-memory JS store
    globalThis.__vaishakhiDb = null;
    return null;
  }
}

function migrateColumns(db: DatabaseSyncType) {
  const cols = db.prepare("PRAGMA table_info(gallery_items)").all() as Array<{ name: string }>;
  const names = new Set(cols.map((c) => c.name));
  const additions: Array<[string, string]> = [
    ["source_website", "TEXT NOT NULL DEFAULT 'Vaishakhi Boutique Atelier'"],
    ["photographer", "TEXT NOT NULL DEFAULT 'Boutique Editorial Studio'"],
    ["license_info", "TEXT NOT NULL DEFAULT 'Original Boutique Asset'"],
    ["approval_status", "TEXT NOT NULL DEFAULT 'approved'"],
    ["is_featured", "INTEGER NOT NULL DEFAULT 0"],
    ["media_type", "TEXT NOT NULL DEFAULT 'image'"],
    ["mime_type", "TEXT NOT NULL DEFAULT 'image/jpeg'"],
    ["file_size", "INTEGER NOT NULL DEFAULT 0"],
    ["display_order", "INTEGER NOT NULL DEFAULT 0"],
    ["storage_path", "TEXT NOT NULL DEFAULT ''"],
    ["alt_text", "TEXT NOT NULL DEFAULT ''"],
    ["uploaded_by", "TEXT NOT NULL DEFAULT 'admin'"],
    ["updated_at", "TEXT NOT NULL DEFAULT ''"],
  ];
  for (const [col, def] of additions) {
    if (!names.has(col)) db.exec(`ALTER TABLE gallery_items ADD COLUMN ${col} ${def};`);
  }
  const colCols = db.prepare("PRAGMA table_info(collections)").all() as Array<{ name: string }>;
  if (!colCols.some((c) => c.name === "is_published")) {
    db.exec("ALTER TABLE collections ADD COLUMN is_published INTEGER NOT NULL DEFAULT 1;");
  }
  const srvCols = db.prepare("PRAGMA table_info(services)").all() as Array<{ name: string }>;
  if (!srvCols.some((c) => c.name === "image_url")) {
    db.exec("ALTER TABLE services ADD COLUMN image_url TEXT NOT NULL DEFAULT '';");
  }
}

function seedSqlite(db: DatabaseSyncType) {
  const collectionCount = db.prepare("SELECT COUNT(*) as cnt FROM collections").get() as { cnt: number };
  if (collectionCount.cnt === 0) {
    const ins = db.prepare(
      `INSERT INTO collections (slug, title, category, description, highlights, image_url, is_featured, is_published, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)`
    );
    for (const c of SEED_COLLECTIONS) {
      ins.run(c[0], c[1], c[2], c[3], JSON.stringify(c[4]), c[5], c[6], c[7]);
    }
  }

  const serviceCount = db.prepare("SELECT COUNT(*) as cnt FROM services").get() as { cnt: number };
  if (serviceCount.cnt === 0) {
    const ins = db.prepare(
      `INSERT INTO services (category, title, description, badge, is_active, sort_order) VALUES (?, ?, ?, ?, 1, ?)`
    );
    for (const s of SEED_SERVICES) {
      ins.run(s[0], s[1], s[2], s[3], s[4]);
    }
  }

  const galleryCount = db.prepare("SELECT COUNT(*) as cnt FROM gallery_items").get() as { cnt: number };
  if (galleryCount.cnt === 0) {
    const ins = db.prepare(
      `INSERT INTO gallery_items (title, category, image_url, source_type, caption, source_website, photographer, license_info, approval_status, is_featured, is_published) VALUES (?, ?, ?, 'editorial', ?, 'Vaishakhi Boutique Editorial', 'Boutique Editorial Studio', 'Original Boutique Showcase Asset', 'approved', 1, 1)`
    );
    for (const g of SEED_GALLERY) {
      ins.run(g[0], g[1], g[2], g[3]);
    }
  }

  const settingsCount = db.prepare("SELECT COUNT(*) as cnt FROM business_settings").get() as { cnt: number };
  if (settingsCount.cnt === 0) {
    const ins = db.prepare("INSERT INTO business_settings (key, value) VALUES (?, ?)");
    for (const [k, v] of Object.entries(DEFAULT_SETTINGS)) {
      ins.run(k, v);
    }
  }
}

function toPlainArray<T>(rows: T[]): T[] {
  return rows.map((row) => ({ ...row }));
}

export function getCollections(includeUnpublished = false): CollectionItem[] {
  const db = getDb();
  if (!db) {
    const list = getMemoryStore().collections;
    return includeUnpublished ? list : list.filter((c) => c.is_published === 1);
  }
  const sql = includeUnpublished
    ? "SELECT * FROM collections ORDER BY sort_order ASC, id ASC"
    : "SELECT * FROM collections WHERE is_published = 1 ORDER BY sort_order ASC, id ASC";
  const rows = db.prepare(sql).all() as Array<Omit<CollectionItem, "highlights"> & { highlights: string }>;
  return rows.map((r) => ({ ...r, highlights: safeParseJsonArray(r.highlights) }));
}

export function createCollection(input: {
  title: string;
  category: string;
  description: string;
  highlights: string[];
  image_url: string;
}): CollectionItem {
  const slug =
    input.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") +
    "-" +
    Date.now().toString().slice(-4);
  const db = getDb();
  if (!db) {
    const store = getMemoryStore();
    const item: CollectionItem = {
      id: ++store.nextId,
      slug,
      title: input.title,
      category: input.category,
      description: input.description,
      highlights: input.highlights,
      image_url: input.image_url,
      is_featured: 1,
      is_published: 1,
      sort_order: 99,
      created_at: new Date().toISOString(),
    };
    store.collections.push(item);
    return item;
  }
  const info = db
    .prepare(
      `INSERT INTO collections (slug, title, category, description, highlights, image_url, is_featured, is_published, sort_order) VALUES (?, ?, ?, ?, ?, ?, 1, 1, 99)`
    )
    .run(slug, input.title, input.category, input.description, JSON.stringify(input.highlights), input.image_url);
  const row = db.prepare("SELECT * FROM collections WHERE id = ?").get(Number(info.lastInsertRowid)) as Omit<CollectionItem, "highlights"> & { highlights: string };
  return { ...row, highlights: safeParseJsonArray(row.highlights) };
}

export function updateCollection(
  id: number,
  input: Partial<Pick<CollectionItem, "title" | "category" | "description" | "image_url" | "is_published" | "is_featured">>
): CollectionItem | null {
  const db = getDb();
  if (!db) {
    const item = getMemoryStore().collections.find((c) => c.id === id);
    if (!item) return null;
    Object.assign(item, input);
    return item;
  }
  const existing = db.prepare("SELECT * FROM collections WHERE id = ?").get(id) as
    | (Omit<CollectionItem, "highlights"> & { highlights: string })
    | undefined;
  if (!existing) return null;
  db.prepare(`UPDATE collections SET title = ?, category = ?, description = ?, image_url = ?, is_published = ?, is_featured = ? WHERE id = ?`).run(
    input.title ?? existing.title,
    input.category ?? existing.category,
    input.description ?? existing.description,
    input.image_url ?? existing.image_url,
    input.is_published ?? existing.is_published,
    input.is_featured ?? existing.is_featured,
    id
  );
  const updated = db.prepare("SELECT * FROM collections WHERE id = ?").get(id) as Omit<CollectionItem, "highlights"> & { highlights: string };
  return { ...updated, highlights: safeParseJsonArray(updated.highlights) };
}

export function deleteCollection(id: number): void {
  const db = getDb();
  if (!db) {
    const store = getMemoryStore();
    store.collections = store.collections.filter((c) => c.id !== id);
    return;
  }
  db.prepare("DELETE FROM collections WHERE id = ?").run(id);
}

export function getServices(includeInactive = false): ServiceItem[] {
  const db = getDb();
  if (!db) {
    const list = getMemoryStore().services;
    return includeInactive ? list : list.filter((s) => s.is_active === 1);
  }
  const sql = includeInactive
    ? "SELECT * FROM services ORDER BY category ASC, sort_order ASC, id ASC"
    : "SELECT * FROM services WHERE is_active = 1 ORDER BY category ASC, sort_order ASC, id ASC";
  return toPlainArray(db.prepare(sql).all() as unknown as ServiceItem[]);
}

export function createService(input: {
  category: "stitching" | "maggam" | "materials";
  title: string;
  description: string;
  badge?: string;
}): ServiceItem {
  const db = getDb();
  if (!db) {
    const store = getMemoryStore();
    const item: ServiceItem = {
      id: ++store.nextId,
      category: input.category,
      title: input.title,
      description: input.description,
      badge: input.badge || "",
      image_url: "",
      is_active: 1,
      sort_order: 99,
      created_at: new Date().toISOString(),
    };
    store.services.push(item);
    return item;
  }
  const info = db
    .prepare(`INSERT INTO services (category, title, description, badge, is_active, sort_order) VALUES (?, ?, ?, ?, 1, 99)`)
    .run(input.category, input.title, input.description, input.badge || "");
  return { ...(db.prepare("SELECT * FROM services WHERE id = ?").get(Number(info.lastInsertRowid)) as unknown as ServiceItem) };
}

export function updateService(
  id: number,
  input: Partial<Pick<ServiceItem, "title" | "description" | "badge" | "image_url" | "is_active" | "category">>
): ServiceItem | null {
  const db = getDb();
  if (!db) {
    const item = getMemoryStore().services.find((s) => s.id === id);
    if (!item) return null;
    Object.assign(item, input);
    return item;
  }
  const existing = db.prepare("SELECT * FROM services WHERE id = ?").get(id) as ServiceItem | undefined;
  if (!existing) return null;
  db.prepare(`UPDATE services SET category = ?, title = ?, description = ?, badge = ?, image_url = ?, is_active = ? WHERE id = ?`).run(
    input.category ?? existing.category,
    input.title ?? existing.title,
    input.description ?? existing.description,
    input.badge ?? existing.badge,
    input.image_url ?? existing.image_url ?? "",
    input.is_active ?? existing.is_active,
    id
  );
  return { ...(db.prepare("SELECT * FROM services WHERE id = ?").get(id) as unknown as ServiceItem) };
}

export function deleteService(id: number): void {
  const db = getDb();
  if (!db) {
    const store = getMemoryStore();
    store.services = store.services.filter((s) => s.id !== id);
    return;
  }
  db.prepare("DELETE FROM services WHERE id = ?").run(id);
}

export function getGalleryItems(includeUnpublished = false): GalleryItem[] {
  const db = getDb();
  if (!db) {
    const list = getMemoryStore().gallery;
    return includeUnpublished
      ? list
      : list.filter((g) => g.is_published === 1 && g.approval_status === "approved");
  }
  const sql = includeUnpublished
    ? "SELECT * FROM gallery_items ORDER BY display_order ASC, is_featured DESC, id DESC"
    : "SELECT * FROM gallery_items WHERE is_published = 1 AND approval_status = 'approved' ORDER BY display_order ASC, is_featured DESC, id DESC";
  return toPlainArray(db.prepare(sql).all() as unknown as GalleryItem[]);
}

export function createGalleryItem(input: {
  title: string;
  category: string;
  image_url: string;
  media_type?: "image" | "video";
  mime_type?: string;
  file_size?: number;
  alt_text?: string;
  display_order?: number;
  storage_path?: string;
  source_type?: "editorial" | "boutique" | "google_places";
  caption?: string;
  source_website?: string;
  photographer?: string;
  license_info?: string;
  approval_status?: "approved" | "pending" | "rejected";
  is_featured?: boolean;
  is_published?: boolean;
  uploaded_by?: string;
}): GalleryItem {
  const now = new Date().toISOString();
  const db = getDb();
  if (!db) {
    const store = getMemoryStore();
    const item: GalleryItem = {
      id: ++store.nextId,
      title: input.title,
      category: input.category,
      image_url: input.image_url,
      media_type: input.media_type || "image",
      mime_type: input.mime_type || "image/jpeg",
      file_size: input.file_size || 0,
      alt_text: input.alt_text || input.title,
      display_order: input.display_order || 0,
      storage_path: input.storage_path || "",
      source_type: input.source_type || "boutique",
      caption: input.caption || "",
      source_website: input.source_website || "Vaishakhi Boutique Upload",
      photographer: input.photographer || "Vaishakhi Boutique",
      license_info: input.license_info || "Owner-Provided Boutique Asset",
      approval_status: input.approval_status || "approved",
      is_featured: input.is_featured ? 1 : 0,
      is_published: input.is_published === false ? 0 : 1,
      uploaded_by: input.uploaded_by || "admin",
      created_at: now,
      updated_at: now,
    };
    store.gallery.unshift(item);
    return item;
  }
  const info = db
    .prepare(
      `INSERT INTO gallery_items (
        title, category, image_url, media_type, mime_type, file_size, alt_text, display_order, storage_path,
        source_type, caption, source_website, photographer, license_info, approval_status, is_featured, is_published,
        uploaded_by, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      input.title,
      input.category,
      input.image_url,
      input.media_type || "image",
      input.mime_type || "image/jpeg",
      input.file_size || 0,
      input.alt_text || input.title,
      input.display_order || 0,
      input.storage_path || "",
      input.source_type || "boutique",
      input.caption || "",
      input.source_website || "Vaishakhi Boutique Upload",
      input.photographer || "Vaishakhi Boutique",
      input.license_info || "Owner-Provided Boutique Asset",
      input.approval_status || "approved",
      input.is_featured ? 1 : 0,
      input.is_published === false ? 0 : 1,
      input.uploaded_by || "admin",
      now
    );
  return { ...(db.prepare("SELECT * FROM gallery_items WHERE id = ?").get(Number(info.lastInsertRowid)) as unknown as GalleryItem) };
}

export function updateGalleryItem(
  id: number,
  input: Partial<
    Pick<
      GalleryItem,
      | "title"
      | "category"
      | "caption"
      | "alt_text"
      | "approval_status"
      | "is_featured"
      | "is_published"
      | "display_order"
      | "source_website"
      | "photographer"
      | "license_info"
    >
  >
): GalleryItem | null {
  const db = getDb();
  if (!db) {
    const item = getMemoryStore().gallery.find((g) => g.id === id);
    if (!item) return null;
    Object.assign(item, input, { updated_at: new Date().toISOString() });
    return item;
  }
  const existing = db.prepare("SELECT * FROM gallery_items WHERE id = ?").get(id) as GalleryItem | undefined;
  if (!existing) return null;
  db.prepare(
    `UPDATE gallery_items SET title = ?, category = ?, caption = ?, alt_text = ?, approval_status = ?, is_featured = ?, is_published = ?, display_order = ?, source_website = ?, photographer = ?, license_info = ?, updated_at = ? WHERE id = ?`
  ).run(
    input.title ?? existing.title,
    input.category ?? existing.category,
    input.caption ?? existing.caption,
    input.alt_text ?? existing.alt_text ?? existing.title,
    input.approval_status ?? existing.approval_status,
    input.is_featured ?? existing.is_featured,
    input.is_published ?? existing.is_published,
    input.display_order ?? existing.display_order,
    input.source_website ?? existing.source_website,
    input.photographer ?? existing.photographer,
    input.license_info ?? existing.license_info,
    new Date().toISOString(),
    id
  );
  return { ...(db.prepare("SELECT * FROM gallery_items WHERE id = ?").get(id) as unknown as GalleryItem) };
}

export function deleteGalleryItem(id: number): void {
  const db = getDb();
  if (!db) {
    const store = getMemoryStore();
    store.gallery = store.gallery.filter((g) => g.id !== id);
    return;
  }
  db.prepare("DELETE FROM gallery_items WHERE id = ?").run(id);
}

export function createAppointment(input: {
  customer_name: string;
  mobile: string;
  service: string;
  preferred_date: string;
  preferred_time: string;
  requirements?: string;
}): AppointmentItem {
  const db = getDb();
  if (!db) {
    const store = getMemoryStore();
    const item: AppointmentItem = {
      id: ++store.nextId,
      customer_name: input.customer_name,
      mobile: input.mobile,
      service: input.service,
      preferred_date: input.preferred_date,
      preferred_time: input.preferred_time,
      requirements: input.requirements || "",
      status: "pending",
      created_at: new Date().toISOString(),
    };
    store.appointments.unshift(item);
    return item;
  }
  const info = db
    .prepare(`INSERT INTO appointments (customer_name, mobile, service, preferred_date, preferred_time, requirements, status) VALUES (?, ?, ?, ?, ?, ?, 'pending')`)
    .run(input.customer_name, input.mobile, input.service, input.preferred_date, input.preferred_time, input.requirements || "");
  return { ...(db.prepare("SELECT * FROM appointments WHERE id = ?").get(Number(info.lastInsertRowid)) as unknown as AppointmentItem) };
}

export function getAppointments(): AppointmentItem[] {
  const db = getDb();
  if (!db) return getMemoryStore().appointments;
  return toPlainArray(db.prepare("SELECT * FROM appointments ORDER BY id DESC").all() as unknown as AppointmentItem[]);
}

export function updateAppointmentStatus(id: number, status: AppointmentItem["status"]): AppointmentItem | null {
  const db = getDb();
  if (!db) {
    const item = getMemoryStore().appointments.find((a) => a.id === id);
    if (!item) return null;
    item.status = status;
    return item;
  }
  db.prepare("UPDATE appointments SET status = ? WHERE id = ?").run(status, id);
  const row = db.prepare("SELECT * FROM appointments WHERE id = ?").get(id) as AppointmentItem | undefined;
  return row ? { ...row } : null;
}

export function createEnquiry(input: {
  customer_name: string;
  mobile: string;
  email?: string;
  subject: string;
  message: string;
}): EnquiryItem {
  const db = getDb();
  if (!db) {
    const store = getMemoryStore();
    const item: EnquiryItem = {
      id: ++store.nextId,
      customer_name: input.customer_name,
      mobile: input.mobile,
      email: input.email || "",
      subject: input.subject,
      message: input.message,
      status: "new",
      created_at: new Date().toISOString(),
    };
    store.enquiries.unshift(item);
    return item;
  }
  const info = db
    .prepare(`INSERT INTO enquiries (customer_name, mobile, email, subject, message, status) VALUES (?, ?, ?, ?, ?, 'new')`)
    .run(input.customer_name, input.mobile, input.email || "", input.subject, input.message);
  return { ...(db.prepare("SELECT * FROM enquiries WHERE id = ?").get(Number(info.lastInsertRowid)) as unknown as EnquiryItem) };
}

export function getEnquiries(): EnquiryItem[] {
  const db = getDb();
  if (!db) return getMemoryStore().enquiries;
  return toPlainArray(db.prepare("SELECT * FROM enquiries ORDER BY id DESC").all() as unknown as EnquiryItem[]);
}

export function updateEnquiryStatus(id: number, status: EnquiryItem["status"]): void {
  const db = getDb();
  if (!db) {
    const item = getMemoryStore().enquiries.find((e) => e.id === id);
    if (item) item.status = status;
    return;
  }
  db.prepare("UPDATE enquiries SET status = ? WHERE id = ?").run(status, id);
}

export function getTestimonials(onlyVerified = true): TestimonialItem[] {
  const db = getDb();
  if (!db) {
    const list = getMemoryStore().testimonials;
    return onlyVerified ? list.filter((t) => t.is_verified === 1) : list;
  }
  const sql = onlyVerified
    ? "SELECT * FROM testimonials WHERE is_verified = 1 ORDER BY id DESC"
    : "SELECT * FROM testimonials ORDER BY id DESC";
  return toPlainArray(db.prepare(sql).all() as unknown as TestimonialItem[]);
}

export function createTestimonial(input: {
  customer_name: string;
  location?: string;
  service?: string;
  rating: number;
  quote: string;
  is_verified?: boolean;
}): TestimonialItem {
  const db = getDb();
  if (!db) {
    const store = getMemoryStore();
    const item: TestimonialItem = {
      id: ++store.nextId,
      customer_name: input.customer_name,
      location: input.location || "Visakhapatnam",
      service: input.service || "",
      rating: Math.min(5, Math.max(1, input.rating)),
      quote: input.quote,
      is_verified: input.is_verified ? 1 : 0,
      created_at: new Date().toISOString(),
    };
    store.testimonials.unshift(item);
    return item;
  }
  const info = db
    .prepare(`INSERT INTO testimonials (customer_name, location, service, rating, quote, is_verified) VALUES (?, ?, ?, ?, ?, ?)`)
    .run(input.customer_name, input.location || "Visakhapatnam", input.service || "", Math.min(5, Math.max(1, input.rating)), input.quote, input.is_verified ? 1 : 0);
  return { ...(db.prepare("SELECT * FROM testimonials WHERE id = ?").get(Number(info.lastInsertRowid)) as unknown as TestimonialItem) };
}

export function toggleTestimonialVerified(id: number, isVerified: boolean): void {
  const db = getDb();
  if (!db) {
    const item = getMemoryStore().testimonials.find((t) => t.id === id);
    if (item) item.is_verified = isVerified ? 1 : 0;
    return;
  }
  db.prepare("UPDATE testimonials SET is_verified = ? WHERE id = ?").run(isVerified ? 1 : 0, id);
}

export function deleteTestimonial(id: number): void {
  const db = getDb();
  if (!db) {
    const store = getMemoryStore();
    store.testimonials = store.testimonials.filter((t) => t.id !== id);
    return;
  }
  db.prepare("DELETE FROM testimonials WHERE id = ?").run(id);
}

export function getBusinessSettings(): BusinessSettingsMap {
  const db = getDb();
  if (!db) return { ...getMemoryStore().settings };
  const rows = db.prepare("SELECT key, value FROM business_settings").all() as Array<{ key: string; value: string }>;
  const map: Record<string, string> = {};
  for (const r of rows) map[r.key] = r.value;
  return {
    business_name: map.business_name || DEFAULT_SETTINGS.business_name,
    tagline: map.tagline || DEFAULT_SETTINGS.tagline,
    brand_promise: map.brand_promise || DEFAULT_SETTINGS.brand_promise,
    phone: map.phone || DEFAULT_SETTINGS.phone,
    whatsapp: map.whatsapp || DEFAULT_SETTINGS.whatsapp,
    address: map.address || DEFAULT_SETTINGS.address,
    working_hours: map.working_hours || DEFAULT_SETTINGS.working_hours,
    closing_note: map.closing_note || DEFAULT_SETTINGS.closing_note,
    announcement: map.announcement || DEFAULT_SETTINGS.announcement,
    google_place_id: map.google_place_id || "",
    hero_headline: map.hero_headline || DEFAULT_SETTINGS.hero_headline,
    hero_description: map.hero_description || DEFAULT_SETTINGS.hero_description,
    seo_title: map.seo_title || DEFAULT_SETTINGS.seo_title,
    seo_description: map.seo_description || DEFAULT_SETTINGS.seo_description,
  };
}

export function updateBusinessSettings(updates: Partial<BusinessSettingsMap>): BusinessSettingsMap {
  const db = getDb();
  if (!db) {
    const store = getMemoryStore();
    for (const [k, v] of Object.entries(updates)) {
      if (typeof v === "string") {
        (store.settings as unknown as Record<string, string>)[k] = v.trim();
      }
    }
    return { ...store.settings };
  }
  const stmt = db.prepare(
    "INSERT INTO business_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
  );
  for (const [k, v] of Object.entries(updates)) {
    if (typeof v === "string") stmt.run(k, v.trim());
  }
  return getBusinessSettings();
}

export function getGooglePlacesCache(): GooglePlacesCache | null {
  const db = getDb();
  if (!db) return getMemoryStore().googleCache;
  const row = db.prepare("SELECT * FROM google_places_cache WHERE id = 1").get() as
    | {
        place_id: string;
        business_name: string;
        formatted_address: string;
        phone_number: string;
        rating: number | null;
        user_rating_count: number | null;
        google_maps_uri: string;
        reviews_json: string;
        photos_json: string;
        last_synced_at: string | null;
        last_error: string | null;
      }
    | undefined;
  if (!row) return null;
  return {
    place_id: row.place_id,
    business_name: row.business_name,
    formatted_address: row.formatted_address,
    phone_number: row.phone_number,
    rating: row.rating,
    user_rating_count: row.user_rating_count,
    google_maps_uri: row.google_maps_uri,
    reviews: safeParseJsonArrayTyped<GoogleReviewData>(row.reviews_json),
    photos: safeParseJsonArrayTyped<GooglePhotoData>(row.photos_json),
    last_synced_at: row.last_synced_at,
    last_error: row.last_error,
  };
}

export function saveGooglePlacesCache(cache: GooglePlacesCache): void {
  const db = getDb();
  if (!db) {
    getMemoryStore().googleCache = cache;
    return;
  }
  db.prepare(
    `INSERT INTO google_places_cache (
      id, place_id, business_name, formatted_address, phone_number,
      rating, user_rating_count, google_maps_uri, reviews_json, photos_json,
      last_synced_at, last_error
    ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      place_id = excluded.place_id,
      business_name = excluded.business_name,
      formatted_address = excluded.formatted_address,
      phone_number = excluded.phone_number,
      rating = excluded.rating,
      user_rating_count = excluded.user_rating_count,
      google_maps_uri = excluded.google_maps_uri,
      reviews_json = excluded.reviews_json,
      photos_json = excluded.photos_json,
      last_synced_at = excluded.last_synced_at,
      last_error = excluded.last_error`
  ).run(
    cache.place_id,
    cache.business_name,
    cache.formatted_address,
    cache.phone_number,
    cache.rating,
    cache.user_rating_count,
    cache.google_maps_uri,
    JSON.stringify(cache.reviews),
    JSON.stringify(cache.photos),
    cache.last_synced_at,
    cache.last_error
  );
}

export function createUploadSession(session: Omit<UploadSession, "created_at">): UploadSession {
  const full: UploadSession = { ...session, created_at: new Date().toISOString() };
  const db = getDb();
  if (!db) {
    getMemoryStore().uploadSessions.set(session.upload_id, full);
    return full;
  }
  db.prepare(
    `INSERT INTO upload_sessions (
      upload_id, file_name, media_type, mime_type, total_size, chunk_size, total_chunks,
      uploaded_chunks_json, temp_path, title, category, caption, source_website, photographer, license_info, is_featured, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    session.upload_id,
    session.file_name,
    session.media_type,
    session.mime_type,
    session.total_size,
    session.chunk_size,
    session.total_chunks,
    JSON.stringify(session.uploaded_chunks),
    session.temp_path,
    session.title,
    session.category,
    session.caption,
    session.source_website,
    session.photographer,
    session.license_info,
    session.is_featured,
    session.status
  );
  return getUploadSession(session.upload_id)!;
}

export function getUploadSession(uploadId: string): UploadSession | null {
  const db = getDb();
  if (!db) {
    return getMemoryStore().uploadSessions.get(uploadId) ?? null;
  }
  const row = db.prepare("SELECT * FROM upload_sessions WHERE upload_id = ?").get(uploadId) as
    | (Omit<UploadSession, "uploaded_chunks"> & { uploaded_chunks_json: string })
    | undefined;
  if (!row) return null;
  return { ...row, uploaded_chunks: safeParseJsonArrayTyped<number>(row.uploaded_chunks_json) };
}

export function markUploadChunk(uploadId: string, chunkIndex: number): UploadSession | null {
  const session = getUploadSession(uploadId);
  if (!session) return null;
  const set = new Set(session.uploaded_chunks);
  set.add(chunkIndex);
  const updated = Array.from(set).sort((a, b) => a - b);
  const db = getDb();
  if (!db) {
    session.uploaded_chunks = updated;
    return session;
  }
  db.prepare("UPDATE upload_sessions SET uploaded_chunks_json = ? WHERE upload_id = ?").run(
    JSON.stringify(updated),
    uploadId
  );
  return getUploadSession(uploadId);
}

export function updateUploadSessionStatus(uploadId: string, status: UploadSession["status"]): void {
  const db = getDb();
  if (!db) {
    const s = getMemoryStore().uploadSessions.get(uploadId);
    if (s) s.status = status;
    return;
  }
  db.prepare("UPDATE upload_sessions SET status = ? WHERE upload_id = ?").run(status, uploadId);
}

function safeParseJsonArray(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

function safeParseJsonArrayTyped<T>(raw: string): T[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}
