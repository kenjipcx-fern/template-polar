import { NextResponse } from 'next/server';
import { polar } from '@/lib/polar';
import { Product } from '@/lib/types';

export async function GET() {
  try {
    const organizationId = process.env.NEXT_PUBLIC_POLAR_ORGANIZATION_ID;
    
    if (!organizationId) {
      return NextResponse.json(
        { error: 'Polar organization ID not configured' },
        { status: 500 }
      );
    }

    console.log('Fetching products for organization:', organizationId);

    // Fetch products from Polar - without filtering by organization first
    const polarProducts = await polar.products.list({
      organizationId,
      limit: 100,
    });

    console.log('Raw Polar response:', JSON.stringify(polarProducts, null, 2));
    console.log('Found products:', polarProducts.result.items?.length || 0);

    // If no products found with organizationId, try without it
    if (!polarProducts.result.items || polarProducts.result.items.length === 0) {
      console.log('No products found with organizationId, trying without filter...');
      const allProducts = await polar.products.list({
        limit: 100,
      });
      console.log('All products response:', allProducts.result.items?.length || 0);
      
      // Filter by organization manually if needed
      const orgProducts = allProducts.result.items?.filter(p => 
        p.organizationId === organizationId
      ) || [];
      
      console.log('Filtered products for org:', orgProducts.length);
      polarProducts.result.items = orgProducts;
    }

    // Transform Polar products to our Product type
    const products: Product[] = polarProducts.result.items?.map((polarProduct, index) => {
      console.log('Processing product:', polarProduct.name, polarProduct.id);
      console.log('Product prices:', polarProduct.prices);
      
      // Try to find one_time price first, then recurring as fallback
      const price = polarProduct.prices?.find(p => p.type === 'one_time') || 
                    polarProduct.prices?.find(p => p.type === 'recurring') ||
                    polarProduct.prices?.[0];
      
      const priceAmount = price && price.amountType === 'fixed' 
        ? (price.priceAmount || 0) / 100 
        : 0;
      
      // Handle images - check for medias array or use default
      const images = polarProduct.medias?.length > 0 
        ? polarProduct.medias.filter(m => m.mimeType.startsWith('image/')).map(m => m.publicUrl || '').filter(Boolean)
        : ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'];
      
      return {
        id: polarProduct.id,
        name: polarProduct.name,
        description: polarProduct.description || 'Do Work for you', // Use your product description
        price: priceAmount,
        currency: 'USD',
        images: images.length > 0 ? images : ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'],
        category: 'Products',
        stock: 100,
        featured: index < 3,
        tags: [],
        createdAt: new Date(polarProduct.createdAt || Date.now()),
        updatedAt: new Date(polarProduct.modifiedAt || Date.now()),
        polarProductId: polarProduct.id,
      };
    }) || [];

    return NextResponse.json({ 
      success: true,
      products,
      count: products.length,
      debug: {
        organizationId,
        rawCount: polarProducts.result.items?.length || 0,
      }
    });
  } catch (error: any) {
    console.error('Failed to sync products:', error);
    return NextResponse.json(
      { 
        error: 'Failed to sync products from Polar',
        message: error?.message,
        details: error?.response?.data
      },
      { status: 500 }
    );
  }
}