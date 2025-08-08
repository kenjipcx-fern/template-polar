import { NextResponse } from 'next/server';

export async function GET() {
  const organizationId = process.env.NEXT_PUBLIC_POLAR_ORGANIZATION_ID;
  const accessToken = process.env.POLAR_ACCESS_TOKEN;
  const server = process.env.POLAR_SERVER || 'production';

  const dashboardUrl = server === 'sandbox' 
    ? 'https://sandbox.polar.sh' 
    : 'https://dashboard.polar.sh';

  // Simple test without any API calls
  return NextResponse.json({
    environment: {
      server,
      hasOrgId: !!organizationId,
      orgId: organizationId || 'NOT SET',
      hasToken: !!accessToken,
      tokenStart: accessToken ? accessToken.substring(0, 20) + '...' : 'NOT SET',
      appUrl: process.env.NEXT_PUBLIC_APP_URL || 'NOT SET',
      successUrl: process.env.POLAR_SUCCESS_URL || 'NOT SET',
    },
    instructions: {
      step1: 'Verify the organization ID matches your Polar dashboard',
      step2: 'Ensure the access token has products:read and checkouts:read permissions',
      step3: 'Make sure your products in Polar are published/active',
      step4: 'Ensure your products have prices set',
    },
    polarDashboard: `${dashboardUrl}/dashboard/products`,
    createToken: `${dashboardUrl}/settings`,
  });
}