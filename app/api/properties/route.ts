import { NextRequest, NextResponse } from 'next/server';
import { generateDummyProperties, filterProperties } from '@/lib/dummyData';

// Simulate database delay for realistic behavior
const SIMULATE_DELAY = 300; // ms

async function simulateDelay() {
  return new Promise((resolve) => setTimeout(resolve, SIMULATE_DELAY));
}

export async function GET(request: NextRequest) {
  try {
    await simulateDelay();

    const searchParams = request.nextUrl.searchParams;
    const purpose = searchParams.get('purpose') as 'rent' | 'buy' | null;
    const minPrice = searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined;
    const maxPrice = searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined;
    const minBeds = searchParams.get('minBeds') ? Number(searchParams.get('minBeds')) : undefined;
    const maxBeds = searchParams.get('maxBeds') ? Number(searchParams.get('maxBeds')) : undefined;
    const minBaths = searchParams.get('minBaths') ? Number(searchParams.get('minBaths')) : undefined;
    const city = searchParams.get('city') || undefined;
    const type = searchParams.get('type') as any;
    const search = searchParams.get('search') || undefined;
    const limit = Number(searchParams.get('limit')) || 50;
    const offset = Number(searchParams.get('offset')) || 0;

    // Generate all properties
    let allProperties = generateDummyProperties(purpose || undefined, 100);

    // Apply filters
    allProperties = filterProperties(allProperties, {
      minPrice,
      maxPrice,
      minBeds,
      maxBeds,
      minBaths,
      city,
      type,
      search,
    });

    // Apply pagination
    const total = allProperties.length;
    const paginatedProperties = allProperties.slice(offset, offset + limit);

    return NextResponse.json({
      data: paginatedProperties,
      total,
      limit,
      offset,
      hasMore: offset + limit < total,
    });
  } catch (error) {
    console.error('Error fetching properties:', error);
    return NextResponse.json({ error: 'Failed to fetch properties' }, { status: 500 });
  }
}
