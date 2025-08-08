'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { RefreshCw, Webhook, Calendar } from 'lucide-react';

interface WebhookEvent {
  id: string;
  timestamp: string;
  type: string;
  data: any;
}

export function WebhookEvents() {
  const [events, setEvents] = useState<WebhookEvent[]>([]);
  const [loading, setLoading] = useState(false);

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
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchEvents, 30000);
    return () => clearInterval(interval);
  }, []);

  const getEventColor = (type: string) => {
    if (type.includes('checkout')) return 'bg-blue-500';
    if (type.includes('order')) return 'bg-green-500';
    if (type.includes('subscription')) return 'bg-purple-500';
    if (type.includes('product')) return 'bg-yellow-500';
    if (type.includes('customer')) return 'bg-pink-500';
    if (type.includes('refund')) return 'bg-red-500';
    return 'bg-gray-500';
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Webhook className="h-5 w-5" />
            <CardTitle>Webhook Events</CardTitle>
            <Badge variant="secondary">{events.length} events</Badge>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={fetchEvents}
            disabled={loading}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {events.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Webhook className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No webhook events yet</p>
              <p className="text-sm mt-2">Events will appear here when Polar sends webhooks</p>
              <div className="mt-4 p-4 bg-muted rounded-lg text-left">
                <p className="font-medium mb-2">Webhook URL:</p>
                <code className="text-xs bg-background px-2 py-1 rounded">
                  {typeof window !== 'undefined' ? `${window.location.origin}/api/webhooks/polar` : ''}
                </code>
              </div>
            </div>
          ) : (
            <ScrollArea className="h-[600px] pr-4">
              <div className="space-y-4">
                {events.map((event) => (
                  <div key={event.id} className="border rounded-lg p-4 bg-card">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${getEventColor(event.type)} animate-pulse`} />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-base">{event.type}</span>
                            <Badge variant="secondary" className="text-xs">
                              ID: {event.data?.data?.id ? event.data.data.id.slice(0, 12) : 'N/A'}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                            <Calendar className="h-3 w-3" />
                            {formatTimestamp(event.timestamp)}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-muted/50 rounded-lg p-3">
                      <p className="text-xs font-medium mb-2 text-muted-foreground">Event Data:</p>
                      <pre className="text-xs bg-background p-3 rounded overflow-x-auto max-h-[300px] overflow-y-auto">
                        {JSON.stringify(event.data, null, 2)}
                      </pre>
                    </div>
                    
                    {/* Display key information based on event type */}
                    {event.type.includes('checkout') && event.data?.data && (
                      <div className="mt-3 pt-3 border-t">
                        <p className="text-sm font-medium mb-1">Quick Info:</p>
                        <div className="text-xs space-y-1 text-muted-foreground">
                          {event.data.data.status && <p>• Status: <span className="text-foreground">{event.data.data.status}</span></p>}
                          {event.data.data.customer_email && <p>• Customer: <span className="text-foreground">{event.data.data.customer_email}</span></p>}
                          {event.data.data.amount && <p>• Amount: <span className="text-foreground">${(event.data.data.amount / 100).toFixed(2)}</span></p>}
                        </div>
                      </div>
                    )}
                    
                    {event.type.includes('order') && event.data?.data && (
                      <div className="mt-3 pt-3 border-t">
                        <p className="text-sm font-medium mb-1">Order Info:</p>
                        <div className="text-xs space-y-1 text-muted-foreground">
                          {event.data.data.id && <p>• Order ID: <span className="text-foreground">{event.data.data.id}</span></p>}
                          {event.data.data.customer && <p>• Customer ID: <span className="text-foreground">{event.data.data.customer.id}</span></p>}
                          {event.data.data.amount && <p>• Total: <span className="text-foreground">${(event.data.data.amount / 100).toFixed(2)}</span></p>}
                        </div>
                      </div>
                    )}
                    
                    {event.type.includes('product') && event.data?.data && (
                      <div className="mt-3 pt-3 border-t">
                        <p className="text-sm font-medium mb-1">Product Info:</p>
                        <div className="text-xs space-y-1 text-muted-foreground">
                          {event.data.data.name && <p>• Name: <span className="text-foreground">{event.data.data.name}</span></p>}
                          {event.data.data.description && <p>• Description: <span className="text-foreground">{event.data.data.description}</span></p>}
                          {event.data.data.is_published !== undefined && <p>• Published: <span className="text-foreground">{event.data.data.is_published ? 'Yes' : 'No'}</span></p>}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </div>
      </CardContent>
    </Card>
  );
}