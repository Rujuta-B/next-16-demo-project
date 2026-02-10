export type Property = {
  id: string;
  title: string;
  purpose: 'rent' | 'buy';
  price: number;
  address: string;
  beds: number;
  baths: number;
  area: number;
  image: string;
  description: string;
  amenities: string[];
};

const properties: Property[] = [
  {
    id: 'rent-101',
    title: 'Modern Downtown Loft',
    purpose: 'rent',
    price: 2400,
    address: 'Downtown, Dubai Marina',
    beds: 2,
    baths: 2,
    area: 980,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688',
    description: 'Bright loft with skyline views, open kitchen, and walkable access to cafes.',
    amenities: ['Gym', 'Pool', 'Parking', 'Balcony'],
  },
  {
    id: 'rent-102',
    title: 'Cozy Family Apartment',
    purpose: 'rent',
    price: 1800,
    address: 'Jumeirah Village Circle',
    beds: 3,
    baths: 2,
    area: 1250,
    image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae',
    description: 'Family-friendly community with parks, schools, and retail nearby.',
    amenities: ['Security', 'Playground', 'Covered Parking'],
  },
  {
    id: 'rent-103',
    title: 'Waterfront Studio',
    purpose: 'rent',
    price: 1350,
    address: 'Dubai Creek Harbour',
    beds: 1,
    baths: 1,
    area: 540,
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511',
    description: 'Compact studio with marina views and direct promenade access.',
    amenities: ['Concierge', 'Pool', 'Gym'],
  },
  {
    id: 'buy-201',
    title: 'Luxury Villa with Garden',
    purpose: 'buy',
    price: 2150000,
    address: 'Arabian Ranches',
    beds: 4,
    baths: 4,
    area: 3200,
    image: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6',
    description: 'Spacious villa with private garden, upgraded finishes, and quiet streets.',
    amenities: ['Private Garden', 'Maid Room', 'Garage'],
  },
  {
    id: 'buy-202',
    title: 'City View Penthouse',
    purpose: 'buy',
    price: 3250000,
    address: 'Business Bay',
    beds: 3,
    baths: 4,
    area: 2700,
    image: 'https://images.unsplash.com/photo-1505691723518-36a5ac3be353',
    description: 'High-rise penthouse with wraparound terrace and premium amenities.',
    amenities: ['Terrace', 'Smart Home', 'Valet'],
  },
  {
    id: 'buy-203',
    title: 'Contemporary Townhouse',
    purpose: 'buy',
    price: 1450000,
    address: 'Dubai Hills Estate',
    beds: 3,
    baths: 3,
    area: 2100,
    image: 'https://images.unsplash.com/photo-1505692794403-35b7a3fcb38f',
    description: 'Modern townhouse close to golf course, shopping, and schools.',
    amenities: ['Community Pool', 'BBQ Area', 'Gym'],
  },
];

export const getProperties = (purpose?: Property['purpose']) => {
  if (!purpose) return properties;
  return properties.filter((property) => property.purpose === purpose);
};

export const getPropertyById = (id: string) => {
  return properties.find((property) => property.id === id) || null;
};
