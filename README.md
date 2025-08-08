# Polar Digital Commerce Template

A minimal, production-ready template for selling digital products, licenses, and subscriptions with Polar payment integration. This template demonstrates best practices for building a digital storefront with Polar's checkout system, product sync, and webhook handling.

## Features

- 📦 **Digital Products** - Sell software licenses, subscriptions, and digital goods
- 🔄 **Product Sync** - Automatically sync products from your Polar organization
- 💳 **Secure Checkout** - Polar handles all payment processing and licensing
- 🔔 **Webhook Events** - Real-time monitoring of all Polar events
- 🛒 **Shopping Cart** - Cart functionality optimized for single-unit purchases
- 🎛️ **Admin Dashboard** - Manage products and monitor integration
- 🐛 **Debug Tools** - Built-in tools for testing and debugging

## Quick Start

### Prerequisites

- Node.js 18+ and pnpm
- Polar account (use [sandbox.polar.sh](https://sandbox.polar.sh) for testing)
- Products created in your Polar dashboard

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-repo/polar-ecommerce-template.git
cd polar-ecommerce-template
```

2. Install dependencies:
```bash
pnpm install
```

3. Configure environment variables:
```bash
cp .env.example .env.local
```

Update `.env.local` with your Polar credentials:
```env
# Polar Configuration
NEXT_PUBLIC_POLAR_ORGANIZATION_ID=your-org-uuid
POLAR_ACCESS_TOKEN=polar_oat_your_token_here
POLAR_SUCCESS_URL=http://localhost:3000/success?checkout_id={CHECKOUT_ID}
POLAR_WEBHOOK_SECRET=your_webhook_secret
POLAR_SERVER=sandbox # Use "sandbox" for testing, "production" for live

# Application URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. Run the development server:
```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Setup Guide

### 1. Create Digital Products in Polar

1. Log into your Polar dashboard
2. Navigate to Products section
3. Create digital products:
   - Software licenses
   - Digital downloads
   - Subscriptions or memberships
   - Ensure products are **Published/Active**

### 2. Sync Products to Your Store

1. Go to `/admin` in your application
2. Click "Sync from Polar" button
3. Products will be imported with their Polar UUIDs

### 3. Configure Webhooks (Optional)

1. In Polar Dashboard → Settings → Webhooks
2. Add webhook endpoint: `https://your-domain.com/api/webhooks/polar`
3. Copy the webhook secret
4. Add to `.env.local` as `POLAR_WEBHOOK_SECRET`

## Project Structure

```
├── app/
│   ├── admin/          # Admin dashboard
│   ├── products/       # Product listing
│   ├── checkout/       # Cart and checkout
│   ├── success/        # Payment success page
│   ├── webhooks/       # Webhook event viewer
│   └── api/
│       ├── checkout/   # Polar checkout handler
│       ├── products/   # Product sync endpoint
│       └── webhooks/   # Webhook receiver
├── components/
│   ├── product-card.tsx
│   ├── cart-drawer.tsx
│   ├── polar-sync.tsx
│   └── webhook-events.tsx
├── lib/
│   ├── polar.ts        # Polar SDK setup
│   ├── types.ts        # TypeScript types
│   └── stores/         # Zustand stores
```

## Key Pages

- `/` - Homepage with feature overview
- `/products` - Product listing (synced from Polar)
- `/admin` - Admin dashboard for managing integration
- `/checkout` - Shopping cart and checkout
- `/webhooks` - Real-time webhook event monitor
- `/checkout-example` - Test checkout with custom parameters

## API Endpoints

- `GET /api/checkout` - Polar checkout handler (accepts query params)
- `GET /api/products/sync` - Sync products from Polar
- `POST /api/webhooks/polar` - Webhook event receiver
- `GET /api/polar-status` - Check configuration status
- `GET /api/test-polar` - Test Polar API connection

## Checkout URL Parameters

The checkout endpoint accepts these query parameters:

- `products` - Product UUID(s) from Polar
- `customerEmail` - Customer's email
- `customerName` - Customer's name
- `customerId` - Polar customer ID
- `customerExternalId` - Your system's customer ID
- `metadata` - URL-encoded JSON string

Example:
```
/api/checkout?products=uuid1&products=uuid2&customerEmail=customer@example.com
```

## Development Workflow

1. **Local Development**: Use sandbox environment
2. **Create Products**: Add products in sandbox.polar.sh
3. **Sync Products**: Use admin dashboard to import
4. **Test Checkout**: Add to cart and complete purchase
5. **Monitor Webhooks**: View events at `/webhooks`
6. **Production**: Switch to production environment

## Known Limitations

### Single Unit Purchases Only
Polar is designed for digital products, licenses, and subscriptions where each purchase is a single unit:
- Each product can only be purchased once per transaction
- Multiple licenses require separate transactions
- Quantity controls are removed to reflect this limitation
- Perfect for software licenses, digital downloads, and subscription services

## Troubleshooting

### Products Not Syncing
- Verify organization ID is correct
- Check access token has `products:read` permission
- Ensure products are published in Polar

### Checkout Not Working
- Products must have valid Polar UUIDs
- Sync products from Polar first
- Check environment (sandbox vs production)
- Ensure products are published/active in Polar

### Webhook Events Not Appearing
- Verify webhook secret is configured
- Check webhook URL is accessible
- Ensure proper permissions are set

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS + shadcn/ui
- **State**: Zustand
- **Payments**: Polar SDK
- **TypeScript**: Full type safety

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_POLAR_ORGANIZATION_ID` | Your Polar organization UUID | Yes |
| `POLAR_ACCESS_TOKEN` | Polar personal access token | Yes |
| `POLAR_SUCCESS_URL` | Redirect URL after successful payment | Yes |
| `POLAR_WEBHOOK_SECRET` | Secret for validating webhooks | No |
| `POLAR_SERVER` | Environment: "sandbox" or "production" | Yes |
| `NEXT_PUBLIC_APP_URL` | Your application URL | Yes |

## License

MIT

## Support

- [Polar Documentation](https://docs.polar.sh)
- [GitHub Issues](https://github.com/your-repo/issues)
- [Discord Community](https://discord.gg/polar)