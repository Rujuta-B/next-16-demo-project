'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Box, Button, Flex, Heading, Text } from '@chakra-ui/react';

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

export default function Home() {
  const [rentals, setRentals] = useState<Property[]>([]);
  const [buys, setBuys] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [rentRes, buyRes] = await Promise.all([
          fetch('/api/properties?purpose=rent'),
          fetch('/api/properties?purpose=buy'),
        ]);
        const rentJson = await rentRes.json();
        const buyJson = await buyRes.json();

        setRentals((rentJson.data || []).slice(0, 3));
        setBuys((buyJson.data || []).slice(0, 3));
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <Box p={{ base: '4', md: '6' }}>
      <Box
        bg='blue.50'
        borderRadius='xl'
        p={{ base: '6', md: '10' }}
        mb='8'
      >
        <Heading size='lg' mb='2'>Find your next home in minutes</Heading>
        <Text color='gray.600' mb='4'>
          Explore curated rentals and properties for sale with our new Next.js 16 experience.
        </Text>
        <Flex gap='3' flexWrap='wrap'>
          <Button as={Link} href='/rent' colorScheme='blue'>Explore Renting</Button>
          <Button as={Link} href='/buy' variant='outline' colorScheme='purple'>Explore Buying</Button>
        </Flex>
      </Box>

      <Flex justifyContent='space-between' alignItems='center' mb='4'>
        <Heading size='md'>Featured Rentals</Heading>
        <Button as={Link} href='/rent' variant='link' colorScheme='blue'>View all</Button>
      </Flex>
      {loading ? (
        <Text>Loading featured rentals...</Text>
      ) : (
        <Flex wrap='wrap' gap='4' mb='10'>
          {rentals.map((property) => (
            <PropertyCard key={property.id} {...property} />
          ))}
        </Flex>
      )}

      <Flex justifyContent='space-between' alignItems='center' mb='4'>
        <Heading size='md'>Featured Homes for Sale</Heading>
        <Button as={Link} href='/buy' variant='link' colorScheme='purple'>View all</Button>
      </Flex>
      {loading ? (
        <Text>Loading featured sales...</Text>
      ) : (
        <Flex wrap='wrap' gap='4'>
          {buys.map((property) => (
            <PropertyCard key={property.id} {...property} />
          ))}
        </Flex>
      )}
    </Box>
  );
}
