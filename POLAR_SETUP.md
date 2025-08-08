# Polar Integration Setup Guide

## Prerequisites

1. **Polar Account**: Sign up at [polar.sh](https://polar.sh) or [sandbox.polar.sh](https://sandbox.polar.sh) for testing
2. **Access Token**: Generate a Personal Access Token with appropriate permissions
3. **Organization**: Create an organization in Polar

## Environment Configuration

Update your `.env.local` file:

```bash
# Polar Configuration
NEXT_PUBLIC_POLAR_ORGANIZATION_ID=your-org-uuid-here
POLAR_ACCESS_TOKEN=polar_oat_your_token_here
POLAR_SUCCESS_URL=http://localhost:3001/success?checkout_id={CHECKOUT_ID}
POLAR_WEBHOOK_SECRET=your_webhook_secret_here
POLAR_SERVER=sandbox  # Use "sandbox" for testing, "production" for live
```

## Setup Steps

### 1. Create Products in Polar

Products must exist in Polar before checkout can work:

1. Go to your Polar dashboard
2. Navigate to Products section
3. Create products with:
   - Name
   - Description
   - Price (one-time or recurring)
   - Ensure products are **Published/Active**

### 2. Sync Products to Your App

1. Go to `/admin` in your app
2. Click "Sync from Polar" button
3. Products will be imported with their Polar UUIDs

### 3. Test Checkout

The checkout flow works as follows:

1. Customer adds products to cart
2. On checkout, the app passes Polar product UUIDs to the checkout API
3. Polar handles payment processing
4. Customer is redirected to success page

## Checkout URL Parameters

The Polar Checkout component accepts these query parameters:

- `products`: Product UUID(s) - can be repeated for multiple products
- `customerEmail`: Customer's email (optional)
- `customerName`: Customer's name (optional)
- `customerId`: Polar customer ID (optional)
- `customerExternalId`: Your system's customer ID (optional)
- `metadata`: URL-encoded JSON string (optional)

### Example URLs:

```
# Single product
/api/checkout?products=550e8400-e29b-41d4-a716-446655440000

# Multiple products (same product)
/api/checkout?products=550e8400-e29b-41d4-a716-446655440000&products=550e8400-e29b-41d4-a716-446655440000

# With customer email
/api/checkout?products=550e8400-e29b-41d4-a716-446655440000&customerEmail=customer@example.com

# Multiple different products
/api/checkout?products=product-uuid-1&products=product-uuid-2
```

## Troubleshooting

### "Invalid UUID" Error

**Problem**: Getting "Input should be a valid UUID" error

**Solution**: 
- Products must have valid Polar UUIDs (not local IDs like "1", "2")
- Sync products from Polar using the Admin dashboard
- Check product IDs with `/api/test-polar` endpoint

### "Product not found" Error

**Problem**: Polar can't find the product

**Solution**:
- Ensure product exists in Polar dashboard
- Product must be published/active
- Check you're using the correct environment (sandbox vs production)

### No Products Showing

**Problem**: Products list is empty

**Solution**:
1. Check your organization ID is correct
2. Verify access token has `products:read` permission
3. Ensure products are created in the correct organization
4. Try `/api/test-polar` to debug the connection

## Webhook Setup

To receive order notifications:

1. Go to Polar Dashboard → Settings → Webhooks
2. Add webhook endpoint: `https://your-domain.com/api/webhooks/polar`
3. Copy the webhook secret
4. Add to `.env.local` as `POLAR_WEBHOOK_SECRET`

## Testing Checklist

- [ ] Environment variables configured
- [ ] Products created in Polar
- [ ] Products synced to app (have Polar UUIDs)
- [ ] Test checkout with valid product UUID
- [ ] Webhook endpoint configured (optional)
- [ ] Success page redirect working

## API Endpoints

- `/api/test-polar` - Test Polar connection and list products
- `/api/polar-status` - Check configuration status
- `/api/products/sync` - Sync products from Polar
- `/api/checkout` - Polar checkout handler
- `/api/webhooks/polar` - Webhook event handler
- `/webhooks` - View webhook events (UI)

## Development Flow

1. Use sandbox environment for testing
2. Create test products in sandbox.polar.sh
3. Sync products to your local app
4. Test checkout flow
5. View webhook events at `/webhooks` or `/admin`
6. Switch to production when ready

## Common Issues

### Mock Products Won't Checkout
The default mock products (ID: "1", "2", etc.) are for demo only. You must:
1. Create real products in Polar
2. Sync them using Admin → "Sync from Polar"
3. Products will then have valid Polar UUIDs for checkout

### Environment Mismatch
Ensure your access token matches your server environment:
- Sandbox tokens only work with `POLAR_SERVER=sandbox`
- Production tokens only work with `POLAR_SERVER=production`