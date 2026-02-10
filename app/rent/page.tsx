'use client';

import { useEffect, useState } from 'react';
import { Box, Flex, Heading, Text } from '@chakra-ui/react';

import PropertyCard from '@/components/PropertyCard';

type Property = {
  id: string;
  title: string;
  purpose: 'rent' | 'buy';
  price: number;
  address: string;
  beds: number;
  baths: number;
  area: number;
  image: string;
};

export default function RentPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/properties?purpose=rent');
        const json = await res.json();
        setProperties(json.data || []);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <Box p={{ base: '4', md: '6' }}>
      <Heading size='lg' mb='2'>Explore Renting</Heading>
      <Text color='gray.500' mb='6'>
        Discover curated rental homes with the best amenities and locations.
      </Text>
      {loading ? (
        <Text>Loading rental homes...</Text>
      ) : (
        <Flex wrap='wrap' gap='4'>
          {properties.map((property) => (
            <PropertyCard key={property.id} {...property} />
          ))}
        </Flex>
      )}
    </Box>
  );
}
