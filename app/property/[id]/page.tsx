'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Box, Flex, Heading, Text, Badge, List, ListItem } from '@chakra-ui/react';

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
  description: string;
  amenities: string[];
};

export default function PropertyDetailPage() {
  const params = useParams();
  const id = typeof params?.id === 'string' ? params.id : '';
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`/api/properties/${id}`);
        const json = await res.json();
        setProperty(json.data || null);
      } finally {
        setLoading(false);
      }
    };

    if (id) load();
  }, [id]);

  if (loading) {
    return <Box p='6'>Loading property...</Box>;
  }

  if (!property) {
    return <Box p='6'>Property not found.</Box>;
  }

  return (
    <Box p={{ base: '4', md: '6' }}>
      <Box position='relative' w='full' h={{ base: '240px', md: '360px' }} mb='6'>
        <Image src={property.image} alt={property.title} fill style={{ objectFit: 'cover' }} />
      </Box>
      <Flex justifyContent='space-between' alignItems='center' mb='4'>
        <Heading size='lg'>{property.title}</Heading>
        <Badge colorScheme={property.purpose === 'rent' ? 'blue' : 'purple'}>
          {property.purpose === 'rent' ? 'For Rent' : 'For Sale'}
        </Badge>
      </Flex>
      <Text color='gray.500' mb='2'>{property.address}</Text>
      <Text fontWeight='bold' fontSize='xl' mb='4'>
        AED {property.price.toLocaleString()}
      </Text>
      <Flex gap='6' mb='6' color='gray.600'>
        <Text>{property.beds} Beds</Text>
        <Text>{property.baths} Baths</Text>
        <Text>{property.area} sqft</Text>
      </Flex>
      <Text mb='6'>{property.description}</Text>
      <Heading size='md' mb='3'>Amenities</Heading>
      <List spacing={2} color='gray.600'>
        {property.amenities.map((amenity) => (
          <ListItem key={amenity}>• {amenity}</ListItem>
        ))}
      </List>
    </Box>
  );
}
