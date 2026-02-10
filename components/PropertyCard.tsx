'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Box, Flex, Text, Badge } from '@chakra-ui/react';

type PropertyCardProps = {
  id: string;
  title: string;
  price: number;
  address: string;
  beds: number;
  baths: number;
  area: number;
  image: string;
  purpose: 'rent' | 'buy';
};

export default function PropertyCard({
  id,
  title,
  price,
  address,
  beds,
  baths,
  area,
  image,
  purpose,
}: PropertyCardProps) {
  return (
    <Box
      borderWidth='1px'
      borderRadius='lg'
      overflow='hidden'
      p='3'
      w={{ base: '100%', md: '48%', lg: '32%' }}
    >
      <Link href={`/property/${id}`}>
        <Box position='relative' w='full' h='200px' mb='3'>
          <Image src={image} alt={title} fill style={{ objectFit: 'cover' }} />
        </Box>
      </Link>
      <Flex justifyContent='space-between' alignItems='center' mb='2'>
        <Badge colorScheme={purpose === 'rent' ? 'blue' : 'purple'}>
          {purpose === 'rent' ? 'For Rent' : 'For Sale'}
        </Badge>
        <Text fontWeight='bold'>AED {price.toLocaleString()}</Text>
      </Flex>
      <Text fontWeight='semibold' fontSize='lg' mb='1'>
        {title}
      </Text>
      <Text color='gray.500' fontSize='sm' mb='3'>
        {address}
      </Text>
      <Flex gap='3' fontSize='sm' color='gray.600'>
        <Text>{beds} Beds</Text>
        <Text>{baths} Baths</Text>
        <Text>{area} sqft</Text>
      </Flex>
    </Box>
  );
}
