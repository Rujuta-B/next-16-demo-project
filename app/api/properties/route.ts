import { NextResponse } from 'next/server';
import { getProperties } from '@/lib/properties';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const purpose = searchParams.get('purpose') as 'rent' | 'buy' | null;

  const data = getProperties(purpose ?? undefined);
  return NextResponse.json({ data });
}
