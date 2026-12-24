"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, IndianRupee, Package, RefreshCw, Truck } from "lucide-react";
import type { MangoOrder, OrderStage } from "@/lib/orders-store";

const NEXT_STAGE: Record<OrderStage, OrderStage> = {
  Confirmed: "Dawn Picked",
  "Dawn Picked": "Paddy-Straw Cured",
  "Paddy-Straw Cured": "Packed",
  Packed: "Out for Delivery",
  "Out for Delivery": "Delivered",
  Delivered: "Delivered",
};

export default function AdminPage() {
  const [orders, setOrders] = useState<MangoOrder[]>([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    setLoading(true);
    const res = await fetch("/api/orders");
    const data = await res.json();
    setOrders(data.orders || []);
    setLoading(false);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const advanceStage = async (order: MangoOrder) => {
    const next = NEXT_STAGE[order.stage];
    await fetch(`/api/orders/${encodeURIComponent(order.id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stage: next }),
    });
    loadOrders();
  };

  const paidTotal = orders
    .filter((o) => o.paymentStatus === "PAID")
    .reduce((s, o) => s + o.totalAmount, 0);
  const pendingTotal = orders
    .filter((o) => o.paymentStatus !== "PAID")
    .reduce((s, o) => s + o.totalAmount, 0);

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#1C0A0E] pb-16">
      <header className="sticky top-0 z-30 bg-[#6E1423] text-[#FAF6EE] px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-sm font-mono">
          <ArrowLeft className="w-4 h-4" />
          <span>Storefront</span>
        </Link>
        <span className="font-display text-xl tracking-wide">
          ORCHARD ADMIN • NUZVID
        </span>
        <button onClick={loadOrders} className="p-2 cursor-pointer" aria-label="Refresh">
          <RefreshCw className="w-4 h-4" />
        </button>
      </header>

      <main className="max-w-3xl mx-auto px-4 pt-6 space-y-6">
        {/* Bank Settlement KPIs */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white border border-[#1C0A0E]/10 p-4 shadow-sm">
            <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-[#2D6A4F] font-bold">
              <IndianRupee className="w-3.5 h-3.5" />
              <span>Settled / Paid UPI</span>
            </div>
            <div className="font-display text-4xl text-[#2D6A4F] mt-1">
              ₹{paidTotal.toLocaleString("en-IN")}
            </div>
            <p className="text-[11px] text-[#1C0A0E]/60 mt-0.5">
              Razorpay T+2 to AP Bank
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-[#1C0A0E]/10 p-4 shadow-sm">
            <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-[#B45309] font-bold">
              <Package className="w-3.5 h-3.5" />
              <span>COD / Pending</span>
            </div>
            <div className="font-display text-4xl text-[#B45309] mt-1">
              ₹{pendingTotal.toLocaleString("en-IN")}
            </div>
            <p className="text-[11px] text-[#1C0A0E]/60 mt-0.5">
              {orders.length} Total Active Orders
            </p>
          </div>
        </div>

        {/* Active Orders */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-3xl">ACTIVE HARVEST ORDERS</h2>
            <span className="font-mono text-xs text-[#6E1423]">
              {loading ? "Syncing..." : `${orders.length} Orders`}
            </span>
          </div>

          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl bg-white border border-[#1C0A0E]/10 p-4 shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-bold text-[#6E1423]">
                    #{order.id}
                  </span>
                  <h3 className="font-bold text-base">{order.customerName}</h3>
                  <p className="text-xs text-[#1C0A0E]/65">
                    {order.address} • Pincode {order.pincode}
                  </p>
                </div>
                <div className="text-right">
                  <div className="font-display text-2xl text-[#6E1423]">
                    ₹{order.totalAmount}
                  </div>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#2D6A4F]/15 text-[#2D6A4F] font-bold">
                    {order.paymentStatus}
                  </span>
                </div>
              </div>

              <div className="text-xs bg-[#FAF6EE] rounded-xl p-2.5 space-y-1">
                {order.items.map((it) => (
                  <div key={it.id} className="flex justify-between">
                    <span>
                      {it.qty}× {it.title}
                    </span>
                    <span className="font-mono">₹{it.price * it.qty}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-[#FFB703]/25 text-[#6E1423] font-bold">
                  Stage: {order.stage}
                </span>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/track?id=${encodeURIComponent(order.id)}`}
                    className="px-3 py-1.5 rounded-full border border-[#1C0A0E]/20 font-mono text-xs"
                  >
                    View Tracker
                  </Link>
                  {order.stage !== "Delivered" && (
                    <button
                      onClick={() => advanceStage(order)}
                      className="px-3.5 py-1.5 rounded-full bg-[#6E1423] text-[#FAF6EE] font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span>Move to {NEXT_STAGE[order.stage]}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
