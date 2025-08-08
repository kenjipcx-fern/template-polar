import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const products = searchParams.getAll('products');
  const customerEmail = searchParams.get('customerEmail');
  
  // Build the Polar checkout URL directly
  const baseUrl = process.env.POLAR_SERVER === 'sandbox' 
    ? 'https://sandbox.polar.sh'
    : 'https://polar.sh';
    
  // Check if we should use the Polar hosted checkout
  const checkoutUrl = new URL(`${baseUrl}/checkout`);
  
  // Add products
  products.forEach(productId => {
    checkoutUrl.searchParams.append('products', productId);
  });
  
  // Add customer email if provided
  if (customerEmail) {
    checkoutUrl.searchParams.append('customer_email', customerEmail);
  }
  
  return NextResponse.json({
    message: 'Debug info for checkout',
    environment: process.env.POLAR_SERVER,
    organizationId: process.env.NEXT_PUBLIC_POLAR_ORGANIZATION_ID,
    products: products,
    customerEmail: customerEmail,
    polarCheckoutUrl: checkoutUrl.toString(),
    apiEndpoint: `${baseUrl}/api/v1/checkouts`,
    testProductUrl: `/api/test-product?id=${products[0]}`,
    instructions: [
      '1. Visit /api/test-product to see all available products',
      `2. Visit /api/test-product?id=${products[0]} to check if this product exists`,
      '3. Make sure the product is published in Polar',
      '4. Try the direct Polar checkout URL above',
    ],
  });
}