'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PolarSync } from '@/components/polar-sync';
import { WebhookEvents } from '@/components/webhook-events';
import { Button } from '@/components/ui/button';
import { ExternalLink, Settings, Webhook } from 'lucide-react';

export default function AdminPage() {
  const polarDashboard = process.env.NEXT_PUBLIC_APP_URL?.includes('localhost') 
    ? 'https://sandbox.polar.sh' 
    : 'https://dashboard.polar.sh';

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Manage your Polar integration and monitor webhook events
        </p>
      </div>

      <div className="grid gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Polar Integration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Sync Products</p>
                  <p className="text-sm text-muted-foreground">
                    Import products from your Polar organization
                  </p>
                </div>
                <PolarSync />
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t">
                <div>
                  <p className="font-medium">Polar Dashboard</p>
                  <p className="text-sm text-muted-foreground">
                    Manage products, view orders, and configure settings
                  </p>
                </div>
                <Button variant="outline" asChild>
                  <a href={polarDashboard} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Open Dashboard
                  </a>
                </Button>
              </div>

              <div className="flex items-center justify-between pt-4 border-t">
                <div>
                  <p className="font-medium">API Status & Debug</p>
                  <p className="text-sm text-muted-foreground">
                    Test your Polar integration and debug issues
                  </p>
                </div>
                <div className="space-x-2">
                  <Button variant="outline" size="sm" asChild>
                    <a href="/api/polar-status" target="_blank">
                      Status
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href="/api/test-polar" target="_blank">
                      Test API
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href="/api/test-product" target="_blank">
                      Products
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Webhook className="h-5 w-5" />
              Quick Links
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" asChild>
                <a href="/products">Products</a>
              </Button>
              <Button variant="outline" asChild>
                <a href="/webhooks">Webhooks</a>
              </Button>
              <Button variant="outline" asChild>
                <a href="/checkout-example">Checkout Test</a>
              </Button>
              <Button variant="outline" asChild>
                <a href="/polar-products">Polar Products</a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <WebhookEvents />
    </div>
  );
}