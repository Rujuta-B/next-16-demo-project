export interface Property {
  id: string;
  title: string;
  purpose: 'rent' | 'buy';
  type: 'apartment' | 'villa' | 'townhouse' | 'studio' | 'penthouse';
  price: number;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  beds: number;
  baths: number;
  area: number;
  image: string;
  gallery: string[];
  description: string;
  yearBuilt: number;
  sqft: number;
  parking: number;
  amenities: string[];
  agent: {
    name: string;
    phone: string;
    email: string;
    image: string;
  };
  rating: number;
  reviews: number;
  featured: boolean;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

const cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Miami', 'Boston', 'Seattle'];
const states = ['NY', 'CA', 'IL', 'TX', 'AZ', 'FL', 'MA', 'WA'];
const propertyTypes: Property['type'][] = ['apartment', 'villa', 'townhouse', 'studio', 'penthouse'];
const amenities = [
  'Pool',
  'Gym',
  'Parking',
  'Balcony',
  'Garden',
  'Air Conditioning',
  'Heating',
  'Laundry',
  'Dishwasher',
  'Fireplace',
  'Security System',
  'Elevator',
];

const agentNames = ['John Smith', 'Sarah Johnson', 'Mike Davis', 'Emily Wilson', 'Robert Brown'];
const images = [
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
  'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800',
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
  'https://images.unsplash.com/photo-1577959375944-97bef7a5d534?w=800',
  'https://images.unsplash.com/photo-1545324418-cc4dc30a6b99?w=800',
];

const agentImages = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
  'https://images.unsplash.com/photo-1507276298519-52b7b3dbe1d9?w=100',
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=100',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
];

// Simple seeded random number generator for deterministic builds
function seededRandom(seed: number): number {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

function generateProperty(index: number, purpose: 'rent' | 'buy'): Property {
  const city = cities[index % cities.length];
  const state = states[index % states.length];
  const type = propertyTypes[index % propertyTypes.length];
  const agentIndex = index % agentNames.length;
  const imageIndex = index % images.length;
  
  // Use seeded random based on index for deterministic generation
  const beds = Math.floor(seededRandom(index * 3 + 1) * 5) + 1;
  const baths = Math.floor(seededRandom(index * 3 + 2) * 3) + 1;
  const area = Math.floor(seededRandom(index * 3 + 3) * 3000) + 800;

  return {
    id: `prop-${index}`,
    title: `Beautiful ${type.charAt(0).toUpperCase() + type.slice(1)} in ${city}`,
    purpose,
    type,
    price:
      purpose === 'rent'
        ? Math.floor(seededRandom(index * 10 + 4) * 3000) + 1000
        : Math.floor(seededRandom(index * 10 + 4) * 800000) + 200000,
    address: `${Math.floor(seededRandom(index * 10 + 5) * 9000) + 1000} ${['Oak', 'Maple', 'Pine', 'Elm', 'Cedar'][index % 5]} Street`,
    city,
    state,
    zipCode: `${String(Math.floor(seededRandom(index * 10 + 6) * 90000) + 10000)}`,
    beds,
    baths,
    area,
    image: images[imageIndex],
    gallery: [
      images[imageIndex],
      images[(imageIndex + 1) % images.length],
      images[(imageIndex + 2) % images.length],
    ],
    description: `Stunning ${type} featuring modern architecture and premium finishes. Perfect for families looking for a comfortable lifestyle. Located in the heart of ${city}, close to schools, shopping, and dining.`,
    yearBuilt: Math.floor(seededRandom(index * 10 + 7) * 30) + 1990,
    sqft: area,
    parking: Math.floor(seededRandom(index * 10 + 8) * 3) + 1,
    amenities: amenities.slice(0, Math.floor(seededRandom(index * 10 + 9) * 7) + 3),
    agent: {
      name: agentNames[agentIndex],
      phone: `+1 ${Math.floor(seededRandom(index * 10 + 10) * 9000000) + 2000000}`,
      email: `agent${index}@realestate.com`,
      image: agentImages[agentIndex],
    },
    rating: Math.floor(seededRandom(index * 10 + 11) * 20) / 4 + 3.5,
    reviews: Math.floor(seededRandom(index * 10 + 12) * 100) + 10,
    featured: index % 5 === 0,
    coordinates: {
      lat: 40.7128 + (seededRandom(index * 10 + 13) - 0.5) * 10,
      lng: -74.006 + (seededRandom(index * 10 + 14) - 0.5) * 10,
    },
  };
}

export function generateDummyProperties(purpose?: 'rent' | 'buy', count: number = 50): Property[] {
  const properties: Property[] = [];

  if (!purpose) {
    // Generate both rent and buy properties
    for (let i = 0; i < count; i++) {
      if (i % 2 === 0) {
        properties.push(generateProperty(i, 'rent'));
      } else {
        properties.push(generateProperty(i, 'buy'));
      }
    }
  } else {
    for (let i = 0; i < count; i++) {
      properties.push(generateProperty(i, purpose));
    }
  }

  return properties;
}

export function filterProperties(
  properties: Property[],
  filters: {
    minPrice?: number;
    maxPrice?: number;
    minBeds?: number;
    maxBeds?: number;
    minBaths?: number;
    city?: string;
    type?: Property['type'];
    search?: string;
  },
): Property[] {
  return properties.filter((prop) => {
    if (filters.minPrice && prop.price < filters.minPrice) return false;
    if (filters.maxPrice && prop.price > filters.maxPrice) return false;
    if (filters.minBeds && prop.beds < filters.minBeds) return false;
    if (filters.maxBeds && prop.beds > filters.maxBeds) return false;
    if (filters.minBaths && prop.baths < filters.minBaths) return false;
    if (filters.city && !prop.city.toLowerCase().includes(filters.city.toLowerCase())) return false;
    if (filters.type && prop.type !== filters.type) return false;
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      return (
        prop.title.toLowerCase().includes(searchLower) ||
        prop.address.toLowerCase().includes(searchLower) ||
        prop.city.toLowerCase().includes(searchLower)
      );
    }
    return true;
  });
}
