'use client';

import { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { RefreshCw, Webhook, Calendar, Copy, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

interface WebhookEvent {
  id: string;
  timestamp: string;
  type: string;
  data: any;
}

export default function WebhooksPage() {
  const [events, setEvents] = useState<WebhookEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/webhooks/polar');
      if (response.ok) {
        const data = await response.json();
        setEvents(data.events || []);
      }
    } catch (error) {
      console.error('Failed to fetch webhook events:', error);
      toast.error('Failed to fetch webhook events');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
    // Auto-refresh every 10 seconds
    const interval = setInterval(fetchEvents, 10000);
    return () => clearInterval(interval);
  }, []);

  const copyToClipboard = (text: string, eventId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(eventId);
    toast.success('Copied to clipboard');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getEventColor = (type: string) => {
    if (type.includes('checkout')) return 'text-blue-600 bg-blue-50 border-blue-200';
    if (type.includes('order')) return 'text-green-600 bg-green-50 border-green-200';
    if (type.includes('subscription')) return 'text-purple-600 bg-purple-50 border-purple-200';
    if (type.includes('product')) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    if (type.includes('customer')) return 'text-pink-600 bg-pink-50 border-pink-200';
    if (type.includes('refund')) return 'text-red-600 bg-red-50 border-red-200';
    return 'text-gray-600 bg-gray-50 border-gray-200';
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const webhookUrl = typeof window !== 'undefined' 
    ? `${window.location.origin}/api/webhooks/polar`
    : '';

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Webhook className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-3xl font-bold">Webhook Events</h1>
                <p className="text-muted-foreground">Monitor all Polar webhook events in real-time</p>
              </div>
            </div>
            <Button
              onClick={fetchEvents}
              disabled={loading}
              size="lg"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>

          {/* Webhook Configuration Info */}
          <Card className="p-6 bg-muted/50">
            <h2 className="font-semibold mb-3">Webhook Configuration</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Your Webhook URL:</p>
                <div className="flex items-center gap-2">
                  <code className="flex-1 bg-background px-3 py-2 rounded text-sm font-mono">
                    {webhookUrl}
                  </code>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(webhookUrl, 'url')}
                  >
                    {copiedId === 'url' ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <div className="text-sm text-muted-foreground">
                <p>To set up webhooks:</p>
                <ol className="list-decimal list-inside mt-1 space-y-1">
                  <li>Go to your Polar dashboard</li>
                  <li>Navigate to Settings → Webhooks</li>
                  <li>Add this URL as your webhook endpoint</li>
                  <li>Set your webhook secret in the .env.local file</li>
                </ol>
              </div>
            </div>
          </Card>
        </div>

        {/* Events Count */}
        <div className="flex items-center gap-4 mb-6">
          <Badge variant="secondary" className="text-lg px-4 py-1">
            {events.length} {events.length === 1 ? 'Event' : 'Events'}
          </Badge>
          {events.length > 0 && (
            <span className="text-sm text-muted-foreground">
              Auto-refreshes every 10 seconds
            </span>
          )}
        </div>

        {/* Events List */}
        {events.length === 0 ? (
          <Card className="p-12 text-center">
            <Webhook className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
            <h2 className="text-xl font-semibold mb-2">No webhook events yet</h2>
            <p className="text-muted-foreground mb-6">
              Events will appear here when Polar sends webhooks to your endpoint
            </p>
            <div className="max-w-md mx-auto text-left bg-muted/50 rounded-lg p-4">
              <p className="text-sm font-medium mb-2">Test your webhook:</p>
              <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                <li>Create a test product in Polar</li>
                <li>Make a test purchase</li>
                <li>Watch events appear here</li>
              </ol>
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            {events.map((event) => (
              <Card key={event.id} className="overflow-hidden">
                <div className={`p-4 border-l-4 ${getEventColor(event.type)}`}>
                  {/* Event Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold">{event.type}</h3>
                        <Badge variant="outline">
                          {event.data?.data?.id ? event.data.data.id.slice(0, 12) + '...' : 'No ID'}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        {formatTimestamp(event.timestamp)}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(JSON.stringify(event.data, null, 2), event.id)}
                    >
                      {copiedId === event.id ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>

                  {/* Key Information */}
                  {event.data?.data && (
                    <div className="mb-4 p-3 bg-background rounded-lg">
                      <p className="text-sm font-medium mb-2">Key Information:</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                        {event.data.data.id && (
                          <div className="flex">
                            <span className="text-muted-foreground mr-2">ID:</span>
                            <span className="font-mono">{event.data.data.id}</span>
                          </div>
                        )}
                        {event.data.data.status && (
                          <div className="flex">
                            <span className="text-muted-foreground mr-2">Status:</span>
                            <Badge variant="outline" className="text-xs">
                              {event.data.data.status}
                            </Badge>
                          </div>
                        )}
                        {event.data.data.customer_email && (
                          <div className="flex">
                            <span className="text-muted-foreground mr-2">Customer:</span>
                            <span>{event.data.data.customer_email}</span>
                          </div>
                        )}
                        {event.data.data.amount && (
                          <div className="flex">
                            <span className="text-muted-foreground mr-2">Amount:</span>
                            <span className="font-semibold">
                              ${(event.data.data.amount / 100).toFixed(2)}
                            </span>
                          </div>
                        )}
                        {event.data.data.name && (
                          <div className="flex">
                            <span className="text-muted-foreground mr-2">Name:</span>
                            <span>{event.data.data.name}</span>
                          </div>
                        )}
                        {event.data.data.created_at && (
                          <div className="flex">
                            <span className="text-muted-foreground mr-2">Created:</span>
                            <span>{new Date(event.data.data.created_at).toLocaleDateString()}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Full JSON Data */}
                  <details className="group">
                    <summary className="cursor-pointer text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                      View Full Event Data
                    </summary>
                    <div className="mt-3">
                      <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-xs">
                        {JSON.stringify(event.data, null, 2)}
                      </pre>
                    </div>
                  </details>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}