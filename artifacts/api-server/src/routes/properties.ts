import { Router, type IRouter, type Request, type Response } from "express";
import { and, desc, eq, gte, lte, count } from "drizzle-orm";
import {
  db,
  propertiesTable,
  propertyImagesTable,
  usersTable,
  type Property as PropertyRow,
  type PropertyImage,
} from "@workspace/db";
import {
  CreatePropertyBody,
  ListPropertiesQueryParams,
  GetPropertyByPublicIdParams,
} from "@workspace/api-zod";
import { requireAuth } from "../middlewares/auth";
import { generatePublicPropertyId } from "../lib/propertyId";

const router: IRouter = Router();

async function serializeProperty(
  property: PropertyRow,
  images: PropertyImage[],
  lister?: { name: string; phone: string } | null,
) {
  return {
    id: property.id,
    propertyId: property.propertyId,
    userId: property.userId,
    propertyType: property.propertyType,
    purpose: property.purpose,
    city: property.city,
    area: property.area,
    address: property.address,
    price: Number(property.price),
    size: Number(property.size),
    sizeUnit: property.sizeUnit,
    bedrooms: property.bedrooms,
    bathrooms: property.bathrooms,
    description: property.description,
    paymentPlan: property.paymentPlan,
    status: property.status,
    rejectionReason: property.rejectionReason,
    createdAt: property.createdAt,
    images: images
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((img) => ({ id: img.id, imageUrl: img.imageUrl, sortOrder: img.sortOrder })),
    listerName: lister?.name ?? null,
    listerPhone: lister?.phone ?? null,
  };
}

router.get("/properties", async (req: Request, res: Response): Promise<void> => {
  const parsed = ListPropertiesQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { city, area, propertyType, purpose, minPrice, maxPrice, bedrooms, page, pageSize } =
    parsed.data;

  const conditions = [eq(propertiesTable.status, "approved")];
  if (city) conditions.push(eq(propertiesTable.city, city));
  if (area) conditions.push(eq(propertiesTable.area, area));
  if (propertyType) conditions.push(eq(propertiesTable.propertyType, propertyType));
  if (purpose) conditions.push(eq(propertiesTable.purpose, purpose));
  if (minPrice !== undefined) conditions.push(gte(propertiesTable.price, String(minPrice)));
  if (maxPrice !== undefined) conditions.push(lte(propertiesTable.price, String(maxPrice)));
  if (bedrooms !== undefined) conditions.push(gte(propertiesTable.bedrooms, bedrooms));

  const whereClause = and(...conditions);

  const [{ value: total }] = await db
    .select({ value: count() })
    .from(propertiesTable)
    .where(whereClause);

  const rows = await db
    .select()
    .from(propertiesTable)
    .where(whereClause)
    .orderBy(desc(propertiesTable.createdAt))
    .limit(pageSize)
    .offset((page - 1) * pageSize);

  const propertyIds = rows.map((r) => r.id);
  const images = propertyIds.length
    ? await db.select().from(propertyImagesTable)
    : [];
  const imagesByProperty = new Map<number, PropertyImage[]>();
  for (const img of images) {
    if (!propertyIds.includes(img.propertyId)) continue;
    const list = imagesByProperty.get(img.propertyId) ?? [];
    list.push(img);
    imagesByProperty.set(img.propertyId, list);
  }

  const items = await Promise.all(
    rows.map((row) => serializeProperty(row, imagesByProperty.get(row.id) ?? [])),
  );

  res.json({ items, total, page, pageSize });
});

router.get("/properties/my", requireAuth, async (req: Request, res: Response): Promise<void> => {
  const rows = await db
    .select()
    .from(propertiesTable)
    .where(eq(propertiesTable.userId, req.currentUser!.id))
    .orderBy(desc(propertiesTable.createdAt));

  const propertyIds = rows.map((r) => r.id);
  const images = propertyIds.length
    ? await db.select().from(propertyImagesTable)
    : [];
  const imagesByProperty = new Map<number, PropertyImage[]>();
  for (const img of images) {
    if (!propertyIds.includes(img.propertyId)) continue;
    const list = imagesByProperty.get(img.propertyId) ?? [];
    list.push(img);
    imagesByProperty.set(img.propertyId, list);
  }

  const items = await Promise.all(
    rows.map((row) => serializeProperty(row, imagesByProperty.get(row.id) ?? [])),
  );
  res.json(items);
});

router.get(
  "/properties/by-property-id/:propertyId",
  async (req: Request, res: Response): Promise<void> => {
    const params = GetPropertyByPublicIdParams.safeParse(req.params);
    if (!params.success) {
      res.status(400).json({ error: params.error.message });
      return;
    }

    const [property] = await db
      .select()
      .from(propertiesTable)
      .where(eq(propertiesTable.propertyId, params.data.propertyId));

    if (!property || property.status !== "approved") {
      res.status(404).json({ error: "Property not found" });
      return;
    }

    const images = await db
      .select()
      .from(propertyImagesTable)
      .where(eq(propertyImagesTable.propertyId, property.id));

    const [lister] = await db
      .select({ name: usersTable.name, phone: usersTable.phone })
      .from(usersTable)
      .where(eq(usersTable.id, property.userId));

    res.json(await serializeProperty(property, images, lister));
  },
);

router.post("/properties", requireAuth, async (req: Request, res: Response): Promise<void> => {
  const parsed = CreatePropertyBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { images, ...data } = parsed.data;

  if (data.propertyType !== "Residential") {
    data.bedrooms = null as unknown as number | undefined;
    data.bathrooms = null as unknown as number | undefined;
  }

  const [property] = await db
    .insert(propertiesTable)
    .values({
      ...data,
      price: String(data.price),
      size: String(data.size),
      userId: req.currentUser!.id,
      propertyId: generatePublicPropertyId(),
    })
    .returning();

  if (images.length > 0) {
    await db.insert(propertyImagesTable).values(
      images.map((imageUrl, index) => ({
        propertyId: property.id,
        imageUrl,
        sortOrder: index,
      })),
    );
  }

  const savedImages = await db
    .select()
    .from(propertyImagesTable)
    .where(eq(propertyImagesTable.propertyId, property.id));

  res.status(201).json(await serializeProperty(property, savedImages));
});

export default router;
