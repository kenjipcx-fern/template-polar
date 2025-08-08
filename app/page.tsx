import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingBag, Webhook, Settings, CreditCard, Package, BarChart } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col gap-8 py-8">
      {/* Hero Section */}
      <section className="text-center py-12">
        <h1 className="text-4xl font-bold mb-4">
          Polar Digital Commerce Template
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          A minimal template for selling digital products, licenses, and subscriptions with Polar.
          Perfect for software, courses, memberships, and digital downloads.
        </p>
        <div className="flex gap-4 justify-center">
          <Button size="lg" asChild>
            <Link href="/products">
              <ShoppingBag className="mr-2 h-5 w-5" />
              Browse Products
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/admin">
              <Settings className="mr-2 h-5 w-5" />
              Admin Dashboard
            </Link>
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section>
        <h2 className="text-2xl font-bold mb-6 text-center">Features</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Product Sync
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Automatically sync digital products from your Polar organization. 
                Manage licenses and subscriptions in Polar, display them in your store.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Secure Checkout
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Polar handles secure payment processing and license delivery. 
                Perfect for digital products with instant access.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Webhook className="h-5 w-5" />
                Webhook Events
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Monitor all webhook events from Polar in real-time. 
                Track orders, subscriptions, and customer events.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5" />
                Shopping Cart
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Shopping cart optimized for digital products 
                with single-unit purchases and instant delivery.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Admin Dashboard
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Manage your store settings, sync products, 
                and monitor integration status.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart className="h-5 w-5" />
                Debug Tools
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Built-in debugging tools to test API connections 
                and validate checkout flows.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Quick Start */}
      <section className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Quick Start</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3 text-sm">
              <li className="flex gap-3">
                <span className="font-bold text-primary">1.</span>
                <div>
                  <strong>Configure Environment</strong>
                  <p className="text-muted-foreground">
                    Set up your Polar API credentials in the .env.local file
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-primary">2.</span>
                <div>
                  <strong>Create Digital Products</strong>
                  <p className="text-muted-foreground">
                    Add software licenses, subscriptions, or digital goods in Polar
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-primary">3.</span>
                <div>
                  <strong>Sync Products</strong>
                  <p className="text-muted-foreground">
                    Go to Admin Dashboard and sync products from Polar
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-primary">4.</span>
                <div>
                  <strong>Test Checkout</strong>
                  <p className="text-muted-foreground">
                    Add products to cart and test the checkout flow
                  </p>
                </div>
              </li>
            </ol>
            
            <div className="mt-6 flex gap-4">
              <Button asChild>
                <Link href="/admin">Get Started</Link>
              </Button>
              <Button variant="outline" asChild>
                <a href="https://github.com/your-repo" target="_blank">
                  View Documentation
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}