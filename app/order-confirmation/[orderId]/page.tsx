"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import * as api from "@/lib/api";
import type { Order } from "@/lib/api";

const STATUS_LABELS: Record<Order["status"], string> = {
  PENDING: "AWAITING PAYMENT",
  PAID: "PAYMENT CONFIRMED",
  FULFILLED: "ORDER FULFILLED",
  CANCELLED: "CANCELLED",
};

/** Add business days (Mon–Fri) to a date. */
function addBusinessDays(date: Date, days: number): Date {
  const result = new Date(date);
  let added = 0;
  while (added < days) {
    result.setDate(result.getDate() + 1);
    const dow = result.getDay();
    if (dow !== 0 && dow !== 6) added++;
  }
  return result;
}

function formatDate(date: Date): string {
  return date
    .toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    .toUpperCase();
}

export default function OrderConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!orderId) return;
    api.getOrder(orderId)
      .then(setOrder)
      .catch(() => setError("Could not load order details."));
  }, [orderId]);

  if (error) {
    return (
      <Shell>
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="text-center">
            <p className="text-sm font-bold mb-4">{error}</p>
            <Link href="/" className="mono text-[10px] underline hover:no-underline">
              RETURN HOME
            </Link>
          </div>
        </div>
      </Shell>
    );
  }

  if (!order) {
    return (
      <Shell>
        <div className="flex-1 flex items-center justify-center">
          <p className="mono text-[10px] text-[#8F928B] tracking-[0.3em] animate-pulse">
            LOADING ORDER...
          </p>
        </div>
      </Shell>
    );
  }

  const isPaid = order.status === "PAID" || order.status === "FULFILLED";
  const orderDate = new Date(order.createdAt);
  const deliveryFrom = addBusinessDays(orderDate, 5);
  const deliveryTo = addBusinessDays(orderDate, 10);

  return (
    <Shell>
      <main className="flex-1 px-6 py-16 max-w-lg mx-auto w-full">

        {/* Status + heading */}
        <div className="mb-10">
          <div className={`inline-block mono text-[9px] tracking-[0.3em] px-2 py-1 border mb-4 ${
            isPaid
              ? "border-black text-black"
              : order.status === "CANCELLED"
              ? "border-red-600 text-red-600"
              : "border-[#8F928B] text-[#8F928B]"
          }`}>
            {STATUS_LABELS[order.status]}
          </div>
          <h1 className="text-3xl font-black tracking-tight mb-2">
            {isPaid ? "ORDER CONFIRMED" : "ORDER PLACED"}
          </h1>
          <p className="mono text-[11px] text-[#45403B] tracking-widest">
            ORDER #{order.orderNumber}
          </p>
        </div>

        {/* Customer details */}
        <div className="border border-[#8F928B] mb-4">
          <div className="px-6 py-3 border-b border-[#8F928B]">
            <p className="mono text-[9px] text-[#8F928B] tracking-[0.3em]">CUSTOMER DETAILS</p>
          </div>
          <div className="divide-y divide-[#8F928B]/40">
            {order.customerName && (
              <Row label="NAME" value={order.customerName} />
            )}
            {order.customerEmail && (
              <Row label="EMAIL" value={order.customerEmail} />
            )}
            {order.customerPhone && (
              <Row label="PHONE" value={order.customerPhone} />
            )}
            <Row
              label="ORDER DATE"
              value={formatDate(orderDate)}
            />
          </div>
        </div>

        {/* Tentative delivery */}
        <div className="border border-[#8F928B] px-6 py-4 mb-4 flex items-start gap-3">
          <div className="flex-1">
            <p className="mono text-[9px] text-[#8F928B] tracking-[0.3em] mb-1">TENTATIVE DELIVERY</p>
            <p className="text-[11px] font-bold tracking-wide">
              {formatDate(deliveryFrom)} — {formatDate(deliveryTo)}
            </p>
            <p className="mono text-[9px] text-[#8F928B] mt-1 normal-case">
              Estimated 5–10 business days · subject to courier updates
            </p>
          </div>
          <span className="mono text-[9px] text-[#45403B] border border-[#8F928B] px-2 py-1 shrink-0">
            ESTIMATE
          </span>
        </div>

        {/* Order items */}
        <div className="border border-[#8F928B] mb-6">
          <div className="px-6 py-3 border-b border-[#8F928B]">
            <p className="mono text-[9px] text-[#8F928B] tracking-[0.3em]">ORDER ITEMS</p>
          </div>
          {order.items.map((item) => (
            <div
              key={item.id}
              className="px-6 py-4 border-b border-[#8F928B] last:border-b-0 flex gap-4 items-start"
            >
              <div className="w-14 shrink-0 overflow-hidden border border-[#8F928B] bg-white" style={{ height: "72px" }}>
                <Image
                  src={item.image}
                  alt={item.name}
                  width={56}
                  height={72}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-bold tracking-wide">{item.name}</p>
                <p className="mono text-[9px] text-[#45403B] mt-1">
                  {item.size} × {item.quantity}
                </p>
              </div>
              <p className="text-[11px] font-bold shrink-0">
                ${(item.priceAtTime * item.quantity).toLocaleString()}
              </p>
            </div>
          ))}
          <div className="px-6 py-4 flex justify-between">
            <span className="text-sm font-black tracking-tight">TOTAL</span>
            <span className="text-sm font-black">${order.total.toLocaleString()}</span>
          </div>
        </div>

        {/* CTA */}
        <Link
          href="/"
          className="block text-center bg-black text-white py-4 text-[11px] font-black tracking-[0.3em] hover:bg-transparent hover:text-black border border-black transition-all"
        >
          CONTINUE SHOPPING
        </Link>
      </main>
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F7F7F7] flex flex-col">
      <header className="px-6 py-4 border-b border-[#8F928B]">
        <Link href="/" className="font-black text-2xl tracking-tighter mono">BRAND</Link>
      </header>
      <div className="flex-1 flex flex-col">{children}</div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-6 py-3 flex justify-between items-baseline gap-4">
      <span className="mono text-[9px] text-[#8F928B] tracking-[0.2em] shrink-0">{label}</span>
      <span className="text-[11px] font-bold text-right truncate">{value}</span>
    </div>
  );
}
