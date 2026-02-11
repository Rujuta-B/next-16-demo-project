import { NextResponse, NextRequest } from 'next/server';
import { generateDummyProperties } from '@/lib/dummyData';

const SIMULATE_DELAY = 200; // ms

async function simulateDelay() {
  return new Promise((resolve) => setTimeout(resolve, SIMULATE_DELAY));
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await simulateDelay();

    const { id } = await params;

    // Generate properties and find the one with the matching ID
    const allProperties = generateDummyProperties(undefined, 100);
    const property = allProperties.find((p) => p.id === id);

    if (!property) {
      return NextResponse.json({ error: 'Property not found' }, { status: 404 });
    }

    return NextResponse.json({ data: property });
  } catch (error) {
    console.error('Error fetching property:', error);
    return NextResponse.json({ error: 'Failed to fetch property' }, { status: 500 });
  }
}
