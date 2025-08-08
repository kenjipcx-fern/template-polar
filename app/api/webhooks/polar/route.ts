import { Webhooks } from "@polar-sh/nextjs";
import { NextResponse } from "next/server";

// In-memory storage for webhook events (in production, use a database)
let webhookEvents: any[] = [];
const MAX_EVENTS = 100; // Keep only the last 100 events

export const POST = Webhooks({
  webhookSecret: process.env.POLAR_WEBHOOK_SECRET!,
  onPayload: async (payload) => {
    // Store the event with timestamp
    const event = {
      id: Math.random().toString(36).substring(7),
      timestamp: new Date().toISOString(),
      type: payload.type,
      data: payload,
    };
    
    // Add to the beginning of the array
    webhookEvents.unshift(event);
    
    // Keep only the last MAX_EVENTS
    if (webhookEvents.length > MAX_EVENTS) {
      webhookEvents = webhookEvents.slice(0, MAX_EVENTS);
    }
    
    console.log(`Webhook received: ${payload.type}`, payload);
  },
  // Individual handlers for specific events
  onCheckoutCreated: async (payload) => {
    console.log('Checkout created:', payload.data.id);
  },
  onCheckoutUpdated: async (payload) => {
    console.log('Checkout updated:', payload.data.id);
  },
  onOrderCreated: async (payload) => {
    console.log('Order created:', payload.data.id);
  },
  onOrderPaid: async (payload) => {
    console.log('Order paid:', payload.data.id);
  },
  onSubscriptionCreated: async (payload) => {
    console.log('Subscription created:', payload.data.id);
  },
  onSubscriptionActive: async (payload) => {
    console.log('Subscription active:', payload.data.id);
  },
  onProductCreated: async (payload) => {
    console.log('Product created:', payload.data.id);
  },
  onProductUpdated: async (payload) => {
    console.log('Product updated:', payload.data.id);
  },
  onCustomerCreated: async (payload) => {
    console.log('Customer created:', payload.data.id);
  },
  onCustomerUpdated: async (payload) => {
    console.log('Customer updated:', payload.data.id);
  },
});

// GET endpoint to retrieve stored webhook events
export async function GET() {
  return NextResponse.json({
    events: webhookEvents,
    total: webhookEvents.length,
  });
}