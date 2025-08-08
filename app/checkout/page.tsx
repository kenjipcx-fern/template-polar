'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useCartStore } from '@/lib/stores/cart-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

export default function CheckoutPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { items, getTotalPrice, clearCart } = useCartStore();

  const handleCheckout = async () => {
    if (!email) {
      toast.error('Please enter your email');
      return;
    }

    if (items.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    setLoading(true);
    try {
      // Serialize items properly, removing any non-serializable data
      const serializedItems = items.map(item => ({
        product: {
          id: item.product.id,
          name: item.product.name,
          description: item.product.description,
          price: item.product.price,
          currency: item.product.currency,
          images: item.product.images,
        },
        quantity: item.quantity,
      }));

      console.log('Sending checkout request with:', { 
        items: serializedItems, 
        customerEmail: email 
      });

      // Build the checkout URL with Polar product IDs
      // Note: Polar doesn't support quantity via multiple product IDs
      // We'll send unique products only and handle quantity differently
      const uniqueProducts = items.map(item => {
        // Use polarProductId if available (for synced products), otherwise use id
        return item.product.polarProductId || item.product.id;
      });
      
      // Check if we have valid Polar product IDs (UUIDs)
      const hasValidPolarIds = uniqueProducts.every(id => 
        id.match(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)
      );
      
      if (!hasValidPolarIds) {
        toast.error('Please sync products from Polar first. Go to Admin → Sync from Polar');
        setLoading(false);
        return;
      }
      
      // Polar is designed for single-unit digital products
      // Each product can only be purchased once per transaction
      
      const params = new URLSearchParams();
      
      // Add unique products only (Polar doesn't handle duplicate IDs well)
      uniqueProducts.forEach(id => params.append('products', id));
      
      // Add customer email
      if (email) {
        params.append('customerEmail', email);
      }
      
      // Redirect to Polar checkout
      const checkoutUrl = `/api/checkout?${params.toString()}`;
      window.location.href = checkoutUrl;
    } catch (error: any) {
      console.error('Checkout error:', error);
      const errorMessage = error?.message || 'Failed to create checkout session. Please try again.';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
          <Link href="/products">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8">
      <Link href="/products">
        <Button variant="ghost" className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Products
        </Button>
      </Link>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Checkout</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <p className="text-sm text-muted-foreground mt-1">
                  We'll send your order confirmation to this email
                </p>
              </div>

              <Separator />

              <div>
                <h3 className="font-medium mb-4">Digital Products</h3>
                <div className="mb-4 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                  <p className="text-xs text-gray-600">
                    Each digital product, license, or subscription is limited to one per purchase.
                  </p>
                </div>
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex gap-4">
                      <div className="relative h-16 w-16 overflow-hidden rounded bg-gray-100">
                        <Image
                          src={item.product.images[0] || '/placeholder.png'}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{item.product.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          ${item.product.price.toFixed(2)}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Digital license
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">
                          ${item.product.price.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full"
                size="lg"
                onClick={handleCheckout}
                disabled={loading || !email}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  'Proceed to Payment'
                )}
              </Button>
            </CardFooter>
          </Card>

          <div className="mt-4 text-center text-sm text-muted-foreground">
            <p>Powered by Polar</p>
            <p className="mt-1">Secure payment processing</p>
          </div>
        </div>
      </div>
    </div>
  );
}