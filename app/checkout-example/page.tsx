'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Copy, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function CheckoutExamplePage() {
  const [productId, setProductId] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerId, setCustomerId] = useState('');
  const [copied, setCopied] = useState(false);

  const buildCheckoutUrl = () => {
    const params = new URLSearchParams();
    
    // Add products (required)
    if (productId) {
      // Support multiple products by splitting on comma
      const products = productId.split(',').map(p => p.trim()).filter(Boolean);
      products.forEach(id => params.append('products', id));
    }
    
    // Add optional parameters
    if (customerEmail) params.append('customerEmail', customerEmail);
    if (customerName) params.append('customerName', customerName);
    if (customerId) params.append('customerId', customerId);
    
    return `/api/checkout?${params.toString()}`;
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success('Copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const checkoutUrl = buildCheckoutUrl();
  const fullUrl = typeof window !== 'undefined' 
    ? `${window.location.origin}${checkoutUrl}`
    : checkoutUrl;

  return (
    <div className="container mx-auto py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Polar Checkout Example</h1>
        <p className="text-muted-foreground">
          Build and test Polar checkout URLs with the correct query parameters
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Build Checkout URL</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="productId">
                Product ID(s) <Badge variant="destructive" className="ml-2">Required</Badge>
              </Label>
              <Input
                id="productId"
                placeholder="550e8400-e29b-41d4-a716-446655440000"
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
              />
              <p className="text-xs text-muted-foreground mt-1">
                Enter Polar product UUID(s). Use comma for multiple products.
              </p>
            </div>

            <div>
              <Label htmlFor="customerEmail">
                Customer Email <Badge variant="outline" className="ml-2">Optional</Badge>
              </Label>
              <Input
                id="customerEmail"
                type="email"
                placeholder="customer@example.com"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="customerName">
                Customer Name <Badge variant="outline" className="ml-2">Optional</Badge>
              </Label>
              <Input
                id="customerName"
                placeholder="Jane Doe"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="customerId">
                Customer ID <Badge variant="outline" className="ml-2">Optional</Badge>
              </Label>
              <Input
                id="customerId"
                placeholder="Polar customer ID"
                value={customerId}
                onChange={(e) => setCustomerId(e.target.value)}
              />
            </div>

            <div className="pt-4 space-y-2">
              <Button
                className="w-full"
                disabled={!productId}
                onClick={() => window.location.href = checkoutUrl}
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                Test Checkout
              </Button>
              
              <Button
                variant="outline"
                className="w-full"
                onClick={() => copyToClipboard(fullUrl)}
              >
                {copied ? (
                  <CheckCircle className="mr-2 h-4 w-4 text-green-600" />
                ) : (
                  <Copy className="mr-2 h-4 w-4" />
                )}
                Copy Full URL
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Generated URL</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-muted p-3 rounded-lg break-all">
                <code className="text-sm">{checkoutUrl || '/api/checkout?products=...'}</code>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Query Parameters</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="font-medium">products</dt>
                  <dd className="text-muted-foreground">
                    Product UUID(s). Can be repeated for multiple products.
                  </dd>
                </div>
                <div>
                  <dt className="font-medium">customerEmail</dt>
                  <dd className="text-muted-foreground">
                    Pre-fill customer email in checkout
                  </dd>
                </div>
                <div>
                  <dt className="font-medium">customerName</dt>
                  <dd className="text-muted-foreground">
                    Pre-fill customer name in checkout
                  </dd>
                </div>
                <div>
                  <dt className="font-medium">customerId</dt>
                  <dd className="text-muted-foreground">
                    Link to existing Polar customer
                  </dd>
                </div>
                <div>
                  <dt className="font-medium">customerExternalId</dt>
                  <dd className="text-muted-foreground">
                    Your system's customer ID
                  </dd>
                </div>
                <div>
                  <dt className="font-medium">metadata</dt>
                  <dd className="text-muted-foreground">
                    URL-encoded JSON string for custom data
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-900">Example URLs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm font-medium text-blue-900">Single Product:</p>
                <code className="text-xs bg-white p-2 rounded block mt-1 break-all">
                  /api/checkout?products=550e8400-e29b-41d4-a716-446655440000
                </code>
              </div>
              <div>
                <p className="text-sm font-medium text-blue-900">Multiple Products:</p>
                <code className="text-xs bg-white p-2 rounded block mt-1 break-all">
                  /api/checkout?products=uuid1&products=uuid2&products=uuid3
                </code>
              </div>
              <div>
                <p className="text-sm font-medium text-blue-900">With Customer Info:</p>
                <code className="text-xs bg-white p-2 rounded block mt-1 break-all">
                  /api/checkout?products=uuid&customerEmail=jane@example.com&customerName=Jane
                </code>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="mt-6 bg-yellow-50 border-yellow-200">
        <CardHeader>
          <CardTitle className="text-yellow-900">Important Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-yellow-800">
            <li>• Product IDs must be valid UUIDs from your Polar account</li>
            <li>• Sync products from Polar using the Admin dashboard to get valid IDs</li>
            <li>• The checkout route is at <code className="bg-yellow-100 px-1">/api/checkout</code></li>
            <li>• Query parameters are passed directly to Polar's checkout</li>
            <li>• Test with sandbox environment first before going live</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}