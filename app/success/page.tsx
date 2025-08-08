'use client';

import { useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useCartStore } from '@/lib/stores/cart-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, ShoppingBag, Package, Loader2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

function SuccessContent() {
  const searchParams = useSearchParams();
  const checkoutId = searchParams.get('checkout_id');
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="py-16">
      <div className="max-w-2xl mx-auto">
        <Card className="border-0 shadow-lg">
          <CardHeader className="text-center pb-6">
            <div className="mx-auto mb-4">
              <div className="relative">
                <CheckCircle className="h-20 w-20 text-green-500 mx-auto" />
                <div className="absolute -top-1 -right-1">
                  <div className="h-6 w-6 bg-green-400 rounded-full animate-ping" />
                </div>
              </div>
            </div>
            
            <CardTitle className="text-3xl font-bold">Payment Successful!</CardTitle>
            <p className="text-muted-foreground mt-2">
              Thank you for your purchase. Your order has been confirmed.
            </p>
          </CardHeader>

          <CardContent className="space-y-6">
            {checkoutId && (
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600">Order Reference</span>
                  <span className="text-sm font-mono">{checkoutId.slice(0, 8)}...</span>
                </div>
              </div>
            )}

            <Separator />

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Package className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <h3 className="font-medium">What's Next?</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    You'll receive a confirmation email with your order details and receipt.
                  </p>
                </div>
              </div>

            </div>

            <Separator />

            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/products" className="flex-1">
                <Button className="w-full" size="lg">
                  <ShoppingBag className="mr-2 h-4 w-4" />
                  Continue Shopping
                </Button>
              </Link>
              
              <Link href="/" className="flex-1">
                <Button variant="outline" className="w-full" size="lg">
                  Back to Home
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            Powered by{' '}
            <a 
              href="https://polar.sh" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              Polar
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="py-16">
        <div className="flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}