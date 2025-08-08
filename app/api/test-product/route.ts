import { NextRequest, NextResponse } from 'next/server';
import { polar } from '@/lib/polar';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const productId = searchParams.get('id');
    
    if (!productId) {
      // List all products
      const products = await polar.products.list({
        organizationId: process.env.NEXT_PUBLIC_POLAR_ORGANIZATION_ID,
        limit: 10,
      });
      
      return NextResponse.json({
        environment: process.env.POLAR_SERVER,
        organizationId: process.env.NEXT_PUBLIC_POLAR_ORGANIZATION_ID,
        totalProducts: products.result.items?.length || 0,
        products: products.result.items?.map(p => ({
          id: p.id,
          name: p.name,
          organizationId: p.organizationId,
          isPublished: p.isPublished,
          prices: p.prices?.map(price => ({
            id: price.id,
            type: price.type,
            amount: price.priceAmount,
            currency: price.priceCurrency,
          })),
        })),
      });
    }
    
    // Get specific product
    try {
      const product = await polar.products.get({ id: productId });
      
      return NextResponse.json({
        found: true,
        product: {
          id: product.id,
          name: product.name,
          description: product.description,
          organizationId: product.organizationId,
          isPublished: product.isPublished,
          prices: product.prices?.map(price => ({
            id: price.id,
            type: price.type,
            amount: price.priceAmount,
            currency: price.priceCurrency,
          })),
        },
        canCheckout: product.isPublished && product.prices && product.prices.length > 0,
      });
    } catch (error: any) {
      return NextResponse.json({
        found: false,
        error: 'Product not found',
        productId,
        message: error.message,
      });
    }
    
  } catch (error: any) {
    console.error('Test product error:', error);
    return NextResponse.json({
      error: 'Failed to fetch products',
      message: error.message,
    }, { status: 500 });
  }
}