import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { propertiesTable, favoritesTable } from "@workspace/db/schema";
import { eq, and, gte, lte, sql } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (req, res) => {
  const { type, city, minPrice, maxPrice, minArea, maxArea, bedrooms, page = "1", limit = "12" } = req.query as Record<string, string>;

  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const offset = (pageNum - 1) * limitNum;

  const conditions: any[] = [];
  if (type) conditions.push(eq(propertiesTable.type, type));
  if (city) conditions.push(eq(propertiesTable.city, city));
  if (minPrice) conditions.push(gte(propertiesTable.price, minPrice));
  if (maxPrice) conditions.push(lte(propertiesTable.price, maxPrice));
  if (minArea) conditions.push(gte(propertiesTable.area, minArea));
  if (maxArea) conditions.push(lte(propertiesTable.area, maxArea));
  if (bedrooms) conditions.push(eq(propertiesTable.bedrooms, parseInt(bedrooms, 10)));

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

  const [props, [{ count }]] = await Promise.all([
    db.select().from(propertiesTable).where(whereClause).limit(limitNum).offset(offset).orderBy(sql`${propertiesTable.createdAt} desc`),
    db.select({ count: sql<number>`cast(count(*) as int)` }).from(propertiesTable).where(whereClause),
  ]);

  const userId = (req as any).session?.userId;
  let favoriteIds = new Set<number>();
  if (userId) {
    const favs = await db.select({ propertyId: favoritesTable.propertyId }).from(favoritesTable).where(eq(favoritesTable.userId, userId));
    favoriteIds = new Set(favs.map(f => f.propertyId));
  }

  const totalPages = Math.ceil(count / limitNum);

  res.json({
    properties: props.map(p => ({
      ...p,
      price: parseFloat(p.price as string),
      area: parseFloat(p.area as string),
      isFavorited: favoriteIds.has(p.id),
    })),
    total: count,
    page: pageNum,
    totalPages,
  });
});

router.get("/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const [prop] = await db.select().from(propertiesTable).where(eq(propertiesTable.id, id)).limit(1);

  if (!prop) {
    return res.status(404).json({ error: "العقار غير موجود" });
  }

  await db.update(propertiesTable).set({ views: (prop.views || 0) + 1 }).where(eq(propertiesTable.id, id));

  const userId = (req as any).session?.userId;
  let isFavorited = false;
  if (userId) {
    const [fav] = await db.select().from(favoritesTable).where(and(eq(favoritesTable.userId, userId), eq(favoritesTable.propertyId, id))).limit(1);
    isFavorited = !!fav;
  }

  res.json({
    ...prop,
    price: parseFloat(prop.price as string),
    area: parseFloat(prop.area as string),
    isFavorited,
    views: (prop.views || 0) + 1,
  });
});

router.post("/", async (req, res) => {
  const { title, description, type, status, price, area, bedrooms, bathrooms, city, district, address } = req.body;

  if (!title || !type || !status || !price || !area || !city) {
    return res.status(400).json({ error: "الحقول المطلوبة مفقودة" });
  }

  const [prop] = await db.insert(propertiesTable).values({
    title, description, type, status,
    price: String(price), area: String(area),
    bedrooms, bathrooms, city, district, address,
    userId: (req as any).session?.userId || null,
    agentName: "وكيل عقارات عسير",
    agentPhone: "0501234567",
  }).returning();

  res.status(201).json({ ...prop, price: parseFloat(prop.price as string), area: parseFloat(prop.area as string) });
});

router.post("/:id/favorite", async (req, res) => {
  const userId = (req as any).session?.userId;
  if (!userId) {
    return res.status(401).json({ error: "يجب تسجيل الدخول أولاً" });
  }

  const propertyId = parseInt(req.params.id, 10);

  const [existing] = await db.select().from(favoritesTable)
    .where(and(eq(favoritesTable.userId, userId), eq(favoritesTable.propertyId, propertyId)))
    .limit(1);

  if (existing) {
    await db.delete(favoritesTable).where(eq(favoritesTable.id, existing.id));
    return res.json({ isFavorited: false, message: "تمت إزالة العقار من المفضلة" });
  }

  await db.insert(favoritesTable).values({ userId, propertyId });
  res.json({ isFavorited: true, message: "تمت إضافة العقار إلى المفضلة" });
});

export default router;
