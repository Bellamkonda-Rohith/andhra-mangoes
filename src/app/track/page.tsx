"use client";

import React, { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Search,
  MessageCircle,
  MapPin,
} from "lucide-react";
import type { MangoOrder, OrderStage } from "@/lib/orders-store";

const STAGES: { stage: OrderStage; label: string; desc: string }[] = [
  { stage: "Confirmed", label: "Order Confirmed & Paid", desc: "Queued for morning orchard pick" },
  { stage: "Dawn Picked", label: "Dawn Picked in Orchard", desc: "Hand-harvested at 85%+ maturity" },
  { stage: "Paddy-Straw Cured", label: "Paddy-Straw Curing", desc: "72-Hr natural zero-carbide ripening" },
  { stage: "Packed", label: "Packed in 5-Ply Crate", desc: "Ventilated air-cushioned mango box" },
  { stage: "Out for Delivery", label: "Out for Express Delivery", desc: "On the way to your doorstep" },
];

function TrackContent() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get("id") || "SUV-2026-8412";
  const [query, setQuery] = useState(initialId);
  const [order, setOrder] = useState<MangoOrder | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchOrder = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(id.trim())}`);
      if (!res.ok) {
        setOrder(null);
        setError("Order ID not found. Try SUV-2026-8412.");
      } else {
        const data = await res.json();
        setOrder(data.order);
      }
    } catch {
      setError("Could not load order status.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder(initialId);
  }, [initialId]);

  const activeStageIdx = order
    ? Math.max(
        0,
        STAGES.findIndex((s) => s.stage === order.stage)
      )
    : 0;

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#1C0A0E] pb-12">
      <header className="sticky top-0 z-30 bg-[#6E1423] text-[#FAF6EE] px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-sm font-mono">
          <ArrowLeft className="w-4 h-4" />
          <span>Home</span>
        </Link>
        <span className="font-display text-xl tracking-wide">HARVEST TRACKER</span>
        <Link href="/admin" className="text-xs font-mono underline text-[#FFB703]">
          Admin
        </Link>
      </header>

      <main className="max-w-xl mx-auto px-4 pt-6 space-y-5">
        {/* Search Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchOrder(query);
          }}
          className="flex gap-2"
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Order ID (e.g. SUV-2026-8412)"
            className="flex-1 px-4 py-3 rounded-2xl bg-white border border-[#1C0A0E]/15 font-mono text-sm outline-none"
          />
          <button
            type="submit"
            className="px-5 py-3 rounded-2xl bg-[#6E1423] text-[#FAF6EE] font-bold text-sm flex items-center gap-1.5 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Track</span>
          </button>
        </form>

        {loading && (
          <div className="p-8 text-center font-mono text-xs text-[#1C0A0E]/60">
            Loading live orchard status...
          </div>
        )}

        {error && (
          <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}

        {order && (
          <>
            {/* Success Banner */}
            <div className="rounded-3xl bg-[#6E1423] text-[#FAF6EE] p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-[#2D6A4F] text-white font-mono text-[10px] uppercase font-bold">
                  {order.paymentStatus === "PAID"
                    ? `₹${order.totalAmount} Paid via UPI`
                    : `${order.paymentMethod} • ₹${order.totalAmount}`}
                </span>
                <span className="font-mono text-xs text-[#FFB703]">
                  #{order.id}
                </span>
              </div>
              <h1 className="font-display text-4xl mt-3">HARVEST RESERVED!</h1>
              <p className="text-xs text-[#FAF6EE]/80 mt-1">
                {order.customerName} • {order.address}, {order.pincode}
              </p>
            </div>

            {/* 5-Step Timeline */}
            <div className="rounded-3xl bg-white border border-[#1C0A0E]/10 p-5 space-y-4">
              <h2 className="font-mono text-xs uppercase font-bold text-[#6E1423]">
                5-Step Farm-to-Doorstep Timeline
              </h2>
              <div className="space-y-4">
                {STAGES.map((st, idx) => {
                  const done = idx < activeStageIdx;
                  const active = idx === activeStageIdx;
                  return (
                    <div key={st.stage} className="flex items-start gap-3">
                      <div className="mt-0.5">
                        {done || active ? (
                          <CheckCircle2
                            className={`w-5 h-5 ${
                              active ? "text-[#F59E0B]" : "text-[#2D6A4F]"
                            }`}
                          />
                        ) : (
                          <Clock className="w-5 h-5 text-[#1C0A0E]/25" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div
                          className={`text-sm font-bold ${
                            active
                              ? "text-[#6E1423]"
                              : done
                              ? "text-[#1C0A0E]"
                              : "text-[#1C0A0E]/45"
                          }`}
                        >
                          {st.label}
                          {active && (
                            <span className="ml-2 text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FFB703]/30 text-[#6E1423]">
                              Active
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#1C0A0E]/60">{st.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Batch Provenance */}
            <div className="rounded-2xl bg-[#EADBC8]/50 border border-[#1C0A0E]/10 p-4 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#6E1423] shrink-0 mt-0.5" />
              <div className="text-xs space-y-1">
                <div className="font-bold">
                  Orchard Batch {order.batchCode} • Nuzvid, Eluru District, AP
                </div>
                <p className="text-[#1C0A0E]/75">
                  Tip: Store mangoes in a cool, dry ventilated spot and enjoy when fragrant and slightly yielding to gentle thumb pressure.
                </p>
              </div>
            </div>

            <a
              href={`https://wa.me/919999999999?text=${encodeURIComponent(
                `Hi Suvarna Orchards! Checking status for Order #${order.id}`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 rounded-full bg-[#25D366] text-white font-bold text-sm flex items-center justify-center gap-2 shadow"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Get Live Updates on WhatsApp</span>
            </a>
          </>
        )}
      </main>
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center font-mono text-xs">Loading tracker...</div>}>
      <TrackContent />
    </Suspense>
  );
}
