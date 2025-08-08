import { NextRequest, NextResponse } from 'next/server';
import { polar } from '@/lib/polar';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const products = searchParams.getAll('products');
    const customerEmail = searchParams.get('customerEmail');
    const customerName = searchParams.get('customerName');
    
    if (!products || products.length === 0) {
      return NextResponse.json(
        { error: 'No products specified' },
        { status: 400 }
      );
    }

    // Remove duplicate product IDs (Polar doesn't handle quantity via duplicates)
    const uniqueProducts = [...new Set(products)];
    
    console.log('Creating checkout with:', {
      originalProducts: products,
      uniqueProducts,
      customerEmail,
      environment: process.env.POLAR_SERVER,
    });

    // Note if quantities were reduced
    if (uniqueProducts.length < products.length) {
      console.log('Note: Duplicate product IDs removed. Polar handles quantity in checkout page.');
    }

    try {
      // Create checkout using the Polar SDK
      const checkout = await polar.checkouts.create({
        products: uniqueProducts,
        successUrl: process.env.POLAR_SUCCESS_URL || `${process.env.NEXT_PUBLIC_APP_URL}/success?checkout_id={CHECKOUT_ID}`,
        customerEmail: customerEmail || undefined,
        customerName: customerName || undefined,
      });

      console.log('Checkout created:', checkout.id);
      
      // Redirect to the checkout URL
      return NextResponse.redirect(checkout.url);
      
    } catch (polarError: any) {
      console.error('Polar API Error:', {
        message: polarError.message,
        status: polarError.statusCode,
        body: polarError.body,
        details: polarError.response?.data,
      });
      
      // Try to provide a more helpful error message
      let errorMessage = 'Failed to create checkout';
      
      if (polarError.statusCode === 404) {
        errorMessage = 'Product not found. Make sure the product exists in Polar.';
      } else if (polarError.statusCode === 401) {
        errorMessage = 'Authentication failed. Check your Polar access token.';
      } else if (polarError.statusCode === 400) {
        errorMessage = 'Invalid request. Check that the product ID is correct.';
      } else if (polarError.body) {
        errorMessage = polarError.body;
      }
      
      return NextResponse.json(
        { 
          error: errorMessage,
          details: polarError.message,
          products: products,
        },
        { status: polarError.statusCode || 500 }
      );
    }
    
  } catch (error: any) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { 
        error: 'An unexpected error occurred',
        message: error.message,
      },
      { status: 500 }
    );
  }
}