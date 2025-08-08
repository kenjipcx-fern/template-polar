import { NextResponse } from 'next/server';
import { polar } from '@/lib/polar';

export async function GET() {
  try {
    const organizationId = process.env.NEXT_PUBLIC_POLAR_ORGANIZATION_ID;
    const accessToken = process.env.POLAR_ACCESS_TOKEN;

    if (!organizationId || !accessToken) {
      return NextResponse.json({
        error: 'Missing environment variables',
        hasOrgId: !!organizationId,
        hasToken: !!accessToken,
      }, { status: 500 });
    }

    // Test the connection by listing products
    console.log('Testing Polar connection for org:', organizationId);
    
    // Try with organizationId
    const products = await polar.products.list({
      organizationId,
      limit: 100,
    });
    
    console.log('Products with orgId:', products.result.items?.length || 0);
    
    // Also try without organizationId to see all products
    const allProducts = await polar.products.list({
      limit: 100,
    });
    
    console.log('All products:', allProducts.result.items?.length || 0);
    
    // Try to get organization details
    let orgDetails = null;
    try {
      const orgs = await polar.organizations.list({});
      orgDetails = orgs.result.items?.find(o => o.id === organizationId);
    } catch (e) {
      console.log('Could not fetch organization details:', e);
    }
    
    // Try to get user info to verify token
    let userInfo = null;
    try {
      const user = await polar.customers.get({ id: 'me' });
      userInfo = { id: user.id, email: user.email };
    } catch (e) {
      console.log('Could not fetch user info');
    }

    return NextResponse.json({
      success: true,
      config: {
        organizationId,
        hasToken: !!accessToken,
        tokenPrefix: accessToken?.substring(0, 15) + '...',
      },
      user: userInfo,
      organization: orgDetails ? {
        id: orgDetails.id,
        name: orgDetails.name,
        slug: orgDetails.slug,
      } : null,
      productsWithOrgId: {
        count: products.result.items?.length || 0,
        items: products.result.items?.map(p => ({
          id: p.id,
          name: p.name,
          organizationId: p.organizationId,
          prices: p.prices?.map(pr => ({
            id: pr.id,
            amount: pr.amountType === 'fixed' ? pr.priceAmount / 100 : null,
            currency: 'USD',
            type: pr.type,
          })),
        })),
      },
      allProductsCount: allProducts.result.items?.length || 0,
      allProducts: allProducts.result.items?.slice(0, 5).map(p => ({
        id: p.id,
        name: p.name,
        organizationId: p.organizationId,
      })),
      debug: {
        message: 'No products found. Make sure your product is published and has a price set in Polar.',
        checkList: [
          '1. Is the product published/active in Polar?',
          '2. Does the product have a one-time price set?',
          '3. Does the access token have product:read permission?',
          '4. Is the organization ID correct?'
        ]
      }
    });
  } catch (error: any) {
    console.error('Polar test error:', error);
    return NextResponse.json({
      error: 'Failed to connect to Polar',
      message: error?.message,
      details: error?.response?.data,
    }, { status: 500 });
  }
}