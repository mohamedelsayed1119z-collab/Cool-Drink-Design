import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { cartTable, productsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { AddToCartBody, RemoveFromCartParams } from "@workspace/api-zod";

const router: IRouter = Router();

const SESSION_ID = "default-session";

router.get("/", async (_req, res) => {
  const items = await db.select({
    id: cartTable.id,
    productId: cartTable.productId,
    quantity: cartTable.quantity,
    product: {
      id: productsTable.id,
      name: productsTable.name,
      description: productsTable.description,
      price: productsTable.price,
      imageUrl: productsTable.imageUrl,
      category: productsTable.category,
      inStock: productsTable.inStock,
      createdAt: productsTable.createdAt,
    },
  })
    .from(cartTable)
    .leftJoin(productsTable, eq(cartTable.productId, productsTable.id))
    .where(eq(cartTable.sessionId, SESSION_ID));
  res.json(items);
});

router.post("/", async (req, res) => {
  const body = AddToCartBody.parse(req.body);
  const existing = await db.select().from(cartTable)
    .where(eq(cartTable.productId, body.productId));

  if (existing.length > 0) {
    const [item] = await db.update(cartTable)
      .set({ quantity: existing[0].quantity + (body.quantity ?? 1) })
      .where(eq(cartTable.id, existing[0].id))
      .returning();
    res.status(201).json(item);
    return;
  }

  const [item] = await db.insert(cartTable).values({
    productId: body.productId,
    quantity: body.quantity ?? 1,
    sessionId: SESSION_ID,
  }).returning();
  res.status(201).json(item);
});

router.delete("/:id", async (req, res) => {
  const { id } = RemoveFromCartParams.parse({ id: Number(req.params.id) });
  await db.delete(cartTable).where(eq(cartTable.id, id));
  res.status(204).send();
});

export default router;
