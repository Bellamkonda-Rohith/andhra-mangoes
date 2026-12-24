import fs from "node:fs";
import path from "node:path";

export type OrderStage =
  | "Confirmed"
  | "Dawn Picked"
  | "Paddy-Straw Cured"
  | "Packed"
  | "Out for Delivery"
  | "Delivered";

export interface OrderItem {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  qty: number;
}

export interface MangoOrder {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  pincode: string;
  ripeness: string;
  giftNote?: string;
  items: OrderItem[];
  totalAmount: number;
  paymentMethod: "UPI / Razorpay" | "Cash on Delivery";
  paymentStatus: "PAID" | "PENDING" | "COD";
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  stage: OrderStage;
  batchCode: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

const SEED_ORDERS: MangoOrder[] = [
  {
    id: "SUV-2026-8412",
    createdAt: "2026-12-24T06:30:00.000Z",
    customerName: "Ananya Reddy",
    phone: "+91 98480 12345",
    address: "Plot 42, Madhapur, Jubilee Enclave",
    pincode: "500081",
    ripeness: "Eat Today",
    items: [
      {
        id: "banganapalle-3kg",
        title: "Banganapalle (3KG Box)",
        subtitle: "Nuzvid & Kurnool • Paddy-Straw Ripened",
        price: 749,
        qty: 1,
      },
      {
        id: "custom-3kg",
        title: "Custom 3KG Andhra Crate",
        subtitle: "2kg Banganapalle, 1kg Ulavapadu Alphonso",
        price: 832,
        qty: 1,
      },
    ],
    totalAmount: 1581,
    paymentMethod: "UPI / Razorpay",
    paymentStatus: "PAID",
    razorpayPaymentId: "pay_demo_8412",
    stage: "Paddy-Straw Cured",
    batchCode: "#AP-NUZ-042",
  },
  {
    id: "SUV-2026-8411",
    createdAt: "2026-12-24T05:15:00.000Z",
    customerName: "Karthik Chowdary",
    phone: "+91 99491 54321",
    address: "14-2-88 Benz Circle, MG Road",
    pincode: "520010",
    ripeness: "Ripens in 3 Days",
    items: [
      {
        id: "ulavapadu-alphonso-5kg",
        title: "Ulavapadu Alphonso (5KG Crate)",
        subtitle: "Prakasam Coast • Coastal Reserve",
        price: 1599,
        qty: 1,
      },
    ],
    totalAmount: 1599,
    paymentMethod: "UPI / Razorpay",
    paymentStatus: "PAID",
    razorpayPaymentId: "pay_demo_8411",
    stage: "Packed",
    batchCode: "#AP-ULV-019",
  },
];

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(ORDERS_FILE)) {
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(SEED_ORDERS, null, 2), "utf8");
  }
}

export function getOrders(): MangoOrder[] {
  ensureStore();
  const raw = fs.readFileSync(ORDERS_FILE, "utf8");
  return JSON.parse(raw) as MangoOrder[];
}

export function getOrderById(id: string): MangoOrder | undefined {
  const cleanId = id.replace(/^#/, "").toUpperCase();
  return getOrders().find((o) => o.id.toUpperCase() === cleanId);
}

export function saveOrder(order: MangoOrder): MangoOrder {
  const orders = getOrders();
  orders.unshift(order);
  fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf8");
  return order;
}

export function updateOrder(
  id: string,
  patch: Partial<MangoOrder>
): MangoOrder | null {
  const orders = getOrders();
  const cleanId = id.replace(/^#/, "").toUpperCase();
  const idx = orders.findIndex((o) => o.id.toUpperCase() === cleanId);
  if (idx === -1) return null;
  orders[idx] = { ...orders[idx], ...patch };
  fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf8");
  return orders[idx];
}
