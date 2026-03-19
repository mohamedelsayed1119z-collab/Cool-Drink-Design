import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { ordersTable, cartTable, productsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { PlaceOrderBody } from "@workspace/api-zod";

const router: IRouter = Router();

const SESSION_ID = "default-session";

router.post("/", async (req, res) => {
  const body = PlaceOrderBody.parse(req.body);

  const cartItems = await db.select({
    id: cartTable.id,
    productId: cartTable.productId,
    quantity: cartTable.quantity,
    product: {
      id: productsTable.id,
      name: productsTable.name,
      price: productsTable.price,
    },
  })
    .from(cartTable)
    .leftJoin(productsTable, eq(cartTable.productId, productsTable.id))
    .where(eq(cartTable.sessionId, SESSION_ID));

  if (cartItems.length === 0) {
    res.status(400).json({ error: "Cart is empty" });
    return;
  }

  const total = cartItems.reduce((sum, item) => {
    return sum + (parseFloat(String(item.product?.price ?? 0)) * item.quantity);
  }, 0);

  const [order] = await db.insert(ordersTable).values({
    customerName: body.customerName,
    customerPhone: body.customerPhone,
    customerAddress: body.customerAddress ?? null,
    items: cartItems,
    total: String(total),
    status: "pending",
  }).returning();

  await db.delete(cartTable).where(eq(cartTable.sessionId, SESSION_ID));

  res.status(201).json(order);
});

router.get("/", async (_req, res) => {
  const orders = await db.select().from(ordersTable).orderBy(ordersTable.createdAt);
  res.json(orders);
});

export default router;
