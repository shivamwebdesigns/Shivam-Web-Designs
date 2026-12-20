import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

function isPassKitConfigured(): boolean {
  return Boolean(
    process.env.APPLE_PASS_TYPE_ID &&
      process.env.APPLE_TEAM_ID &&
      process.env.APPLE_PASS_CERT_P12 &&
      process.env.APPLE_PASS_CERT_PASSWORD
  );
}

/**
 * Checks Apple Wallet (.pkpass) signing readiness for the digital business card.
 * Real .pkpass bundles require an Apple Developer Pass Type ID certificate and WWDR PKCS#7 signature.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const format = searchParams.get('format');
  const configured = isPassKitConfigured();

  if (format === 'status') {
    return NextResponse.json({
      available: configured,
      reason: configured ? 'configured' : 'no_apple_passkit_cert',
      fallback: 'vcard_and_pass_image',
    });
  }

  return NextResponse.json(
    {
      available: false,
      error:
        'Native .pkpass generation requires an Apple Developer Pass Type ID certificate configured in server environment variables.',
    },
    { status: 501 }
  );
}
