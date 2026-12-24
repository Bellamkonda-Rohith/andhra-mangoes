import { NextRequest, NextResponse } from "next/server";
import { getOrders, saveOrder, MangoOrder } from "@/lib/orders-store";

export async function GET() {
  const orders = getOrders();
  return NextResponse.json({ orders });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      customerName,
      phone,
      address,
      pincode,
      ripeness = "Eat Today",
      giftNote = "",
      items,
      totalAmount,
    } = body;

    if (
      !customerName ||
      !phone ||
      !address ||
      !pincode ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return NextResponse.json(
        { error: "Missing required customer or crate details." },
        { status: 400 }
      );
    }

    const orderId = `SUV-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: MangoOrder = {
      id: orderId,
      createdAt: new Date().toISOString(),
      customerName,
      phone,
      address,
      pincode,
      ripeness,
      giftNote,
      items,
      totalAmount: Number(totalAmount),
      paymentMethod: "Cash on Delivery",
      paymentStatus: "PENDING",
      stage: "Confirmed",
      batchCode: "#AP-NUZ-043",
    };

    saveOrder(newOrder);

    return NextResponse.json({ order: newOrder });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create order" },
      { status: 500 }
    );
  }
}
