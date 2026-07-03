import { Router, type IRouter, type Request, type Response } from "express";
import { desc, eq } from "drizzle-orm";
import { db, propertiesTable, propertyImagesTable, type PropertyImage } from "@workspace/db";
import {
  AdminListPropertiesQueryParams,
  ApprovePropertyParams,
  RejectPropertyParams,
  RejectPropertyBody,
} from "@workspace/api-zod";
import { requireAdmin } from "../middlewares/auth";

const router: IRouter = Router();

async function serializeProperty(property: typeof propertiesTable.$inferSelect, images: PropertyImage[]) {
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
    listerName: null,
    listerPhone: null,
  };
}

router.get(
  "/admin/properties",
  requireAdmin,
  async (req: Request, res: Response): Promise<void> => {
    const parsed = AdminListPropertiesQueryParams.safeParse(req.query);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.message });
      return;
    }

    const rows = parsed.data.status
      ? await db
          .select()
          .from(propertiesTable)
          .where(eq(propertiesTable.status, parsed.data.status))
          .orderBy(desc(propertiesTable.createdAt))
      : await db.select().from(propertiesTable).orderBy(desc(propertiesTable.createdAt));

    const propertyIds = rows.map((r) => r.id);
    const images = propertyIds.length ? await db.select().from(propertyImagesTable) : [];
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
  },
);

router.patch(
  "/admin/properties/:id/approve",
  requireAdmin,
  async (req: Request, res: Response): Promise<void> => {
    const params = ApprovePropertyParams.safeParse(req.params);
    if (!params.success) {
      res.status(400).json({ error: params.error.message });
      return;
    }

    const [property] = await db
      .update(propertiesTable)
      .set({ status: "approved", rejectionReason: null })
      .where(eq(propertiesTable.id, params.data.id))
      .returning();

    if (!property) {
      res.status(404).json({ error: "Property not found" });
      return;
    }

    const images = await db
      .select()
      .from(propertyImagesTable)
      .where(eq(propertyImagesTable.propertyId, property.id));

    res.json(await serializeProperty(property, images));
  },
);

router.patch(
  "/admin/properties/:id/reject",
  requireAdmin,
  async (req: Request, res: Response): Promise<void> => {
    const params = RejectPropertyParams.safeParse(req.params);
    if (!params.success) {
      res.status(400).json({ error: params.error.message });
      return;
    }

    const body = RejectPropertyBody.safeParse(req.body ?? {});
    if (!body.success) {
      res.status(400).json({ error: body.error.message });
      return;
    }

    const [property] = await db
      .update(propertiesTable)
      .set({ status: "rejected", rejectionReason: body.data.reason ?? null })
      .where(eq(propertiesTable.id, params.data.id))
      .returning();

    if (!property) {
      res.status(404).json({ error: "Property not found" });
      return;
    }

    const images = await db
      .select()
      .from(propertyImagesTable)
      .where(eq(propertyImagesTable.propertyId, property.id));

    res.json(await serializeProperty(property, images));
  },
);

export default router;
