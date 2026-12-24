"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, CheckCircle2, Truck, MessageCircle, ExternalLink } from "lucide-react";

export interface CartItem {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  qty: number;
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function CartDrawer({
  open,
  onClose,
  items,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [pincode, setPincode] = useState("500081");
  const [pincodeStatus, setPincodeStatus] = useState<string | null>(
    "Express 24-Hr Farm Delivery available (Andhra & Telangana)!"
  );
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);
  const [placedTotal, setPlacedTotal] = useState(0);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const checkPincode = () => {
    const clean = pincode.trim();
    if (!/^\d{6}$/.test(clean)) {
      setPincodeStatus("Enter a valid 6-digit Indian pincode.");
      return;
    }
    if (clean.startsWith("5")) {
      setPincodeStatus("Express 24-Hr Farm Delivery available (Andhra & Telangana)!");
    } else {
      setPincodeStatus("48–72 Hr Air-Cushioned Express Delivery available!");
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0 || submitting) return;
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          phone,
          address,
          pincode,
          items,
          totalAmount: subtotal,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not create order.");
      }

      setPlacedTotal(subtotal);
      setPlacedOrderId(data.order.id);
      onClear();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Order failed");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappText = encodeURIComponent(
    `Hello Suvarna Orchards! 🥭\nOrder ID: #${placedOrderId || ""}\nTotal: ₹${placedTotal}\nName: ${customerName}\nPhone: ${phone}\nAddress: ${address} (${pincode})`
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            className="fixed inset-x-0 bottom-0 sm:inset-y-0 sm:left-auto sm:right-0 sm:w-[440px] z-50 bg-[#FAF6EE] text-[#1C0A0E] rounded-t-3xl sm:rounded-none shadow-2xl flex flex-col max-h-[92vh] sm:max-h-screen"
          >
            {/* Header */}
            <div className="p-5 border-b border-[#1C0A0E]/10 flex items-center justify-between bg-[#6E1423] text-[#FAF6EE] rounded-t-3xl sm:rounded-none">
              <div>
                <h3 className="font-display text-2xl tracking-wide">YOUR MANGO CRATE</h3>
                <p className="font-mono text-[11px] text-[#FFB703]">
                  Direct from Andhra Pradesh Orchards
                </p>
              </div>
              <button
                onClick={() => {
                  setPlacedOrderId(null);
                  onClose();
                }}
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center cursor-pointer"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {placedOrderId ? (
                <div className="py-8 text-center space-y-4">
                  <CheckCircle2 className="w-16 h-16 text-[#2D6A4F] mx-auto" />
                  <div className="font-mono text-xs text-[#6E1423] font-bold">
                    ORDER #{placedOrderId}
                  </div>
                  <h4 className="font-display text-4xl text-[#1C0A0E]">
                    HARVEST RESERVED!
                  </h4>
                  <p className="text-sm text-[#1C0A0E]/75 max-w-xs mx-auto">
                    Thank you, <span className="font-bold">{customerName}</span>! Your farm-fresh crate (₹{placedTotal}) is queued for morning harvest sorting.
                  </p>
                  <div className="flex flex-col gap-2.5 pt-2">
                    <Link
                      href={`/track?id=${encodeURIComponent(placedOrderId)}`}
                      onClick={onClose}
                      className="inline-flex items-center justify-center gap-2 bg-[#6E1423] text-[#FAF6EE] font-bold px-5 py-3 rounded-full shadow-md text-sm"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Track Live Harvest Status</span>
                    </Link>
                    <a
                      href={`https://wa.me/919999999999?text=${whatsappText}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-5 py-3 rounded-full shadow-md text-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Receipt on WhatsApp</span>
                    </a>
                  </div>
                  <div>
                    <button
                      onClick={() => {
                        setPlacedOrderId(null);
                        onClose();
                      }}
                      className="text-xs font-mono underline text-[#6E1423] cursor-pointer mt-2"
                    >
                      Continue Shopping
                    </button>
                  </div>
                </div>
              ) : items.length === 0 ? (
                <div className="py-16 text-center text-[#1C0A0E]/60">
                  <p className="font-display text-3xl text-[#1C0A0E]/40">CRATE IS EMPTY</p>
                  <p className="text-sm mt-2">
                    Pick a variety from the rotating platter or build your custom box!
                  </p>
                </div>
              ) : (
                <>
                  {/* Items */}
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="p-3.5 rounded-2xl bg-white border border-[#1C0A0E]/10 flex items-center justify-between gap-3"
                      >
                        <div>
                          <h4 className="font-bold text-sm">{item.title}</h4>
                          <p className="text-xs text-[#1C0A0E]/65">{item.subtitle}</p>
                          <p className="font-mono text-xs font-bold text-[#6E1423] mt-1">
                            {item.qty} × ₹{item.price} = ₹{item.qty * item.price}
                          </p>
                        </div>
                        <button
                          onClick={() => onRemove(item.id)}
                          className="p-2 text-[#1C0A0E]/40 hover:text-red-600 cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Pincode Check */}
                  <div className="p-3.5 rounded-2xl bg-[#EADBC8]/45 border border-[#1C0A0E]/10">
                    <label className="font-mono text-[11px] uppercase font-bold text-[#6E1423] flex items-center gap-1.5 mb-2">
                      <Truck className="w-3.5 h-3.5" /> Check Delivery Pincode
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        maxLength={6}
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        placeholder="e.g. 500081 or 520001"
                        className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#1C0A0E]/15 text-sm outline-none"
                      />
                      <button
                        type="button"
                        onClick={checkPincode}
                        className="px-4 py-2 rounded-xl bg-[#1C0A0E] text-[#FAF6EE] font-mono text-xs cursor-pointer"
                      >
                        Check
                      </button>
                    </div>
                    {pincodeStatus && (
                      <p className="text-xs text-[#2D6A4F] font-medium mt-2">
                        {pincodeStatus}
                      </p>
                    )}
                  </div>

                  {/* Checkout Form */}
                  <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-3">
                    <input
                      required
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1C0A0E]/15 text-sm outline-none"
                    />
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="WhatsApp / Mobile Number (+91)"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1C0A0E]/15 text-sm outline-none"
                    />
                    <textarea
                      required
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Delivery Address & Landmark"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1C0A0E]/15 text-sm outline-none resize-none"
                    />
                    {errorMsg && (
                      <p className="text-xs text-red-600 font-medium">{errorMsg}</p>
                    )}
                  </form>
                </>
              )}
            </div>

            {/* Footer Checkout CTA */}
            {items.length > 0 && !placedOrderId && (
              <div className="p-5 border-t border-[#1C0A0E]/10 bg-white">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs uppercase text-[#1C0A0E]/60">
                    Total Payable
                  </span>
                  <span className="font-display text-3xl text-[#6E1423]">
                    ₹{subtotal}
                  </span>
                </div>
                <button
                  type="submit"
                  form="checkout-form"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-full bg-[#FFB703] hover:bg-[#F59E0B] text-[#1C0A0E] font-bold text-base shadow-lg cursor-pointer transition-colors disabled:opacity-60"
                >
                  {submitting
                    ? "Confirming Order..."
                    : `Confirm Harvest Order — ₹${subtotal}`}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
