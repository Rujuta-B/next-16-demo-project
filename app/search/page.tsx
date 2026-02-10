'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { Flex, Box, Text, Icon } from '@chakra-ui/react';
import { BsFilter } from 'react-icons/bs';

import Property from '@/components/Property';
import SearchFilters from '@/components/SearchFilters';
import { baseUrl, fetchApi } from '@/utils/fetchApi';
import noresult from '@/assets/images/noresult.svg';

function SearchContent() {
  const searchParams = useSearchParams();
  const [searchFilters, setSearchFilters] = useState(false);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      try {
        const purpose = searchParams.get('purpose') || 'for-rent';
        const rentFrequency = searchParams.get('rentFrequency') || 'yearly';
        const minPrice = searchParams.get('minPrice') || '0';
        const maxPrice = searchParams.get('maxPrice') || '1000000';
        const roomsMin = searchParams.get('roomsMin') || '0';
        const bathsMin = searchParams.get('bathsMin') || '0';
        const sort = searchParams.get('sort') || 'price-desc';
        const areaMax = searchParams.get('areaMax') || '35000';
        const locationExternalIDs = searchParams.get('locationExternalIDs') || '5002';
        const categoryExternalID = searchParams.get('categoryExternalID') || '4';

        const data = await fetchApi(
          `${baseUrl}/properties/list?locationExternalIDs=${locationExternalIDs}&purpose=${purpose}&categoryExternalID=${categoryExternalID}&bathsMin=${bathsMin}&rentFrequency=${rentFrequency}&priceMin=${minPrice}&priceMax=${maxPrice}&roomsMin=${roomsMin}&sort=${sort}&areaMax=${areaMax}`
        );

        setProperties(data?.hits || []);
      } catch (error) {
        console.error('Error fetching properties:', error);
        setProperties([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, [searchParams]);

  if (loading) {
    return <Box p='4'>Loading...</Box>;
  }

  return (
    <Box>
      <Flex
        onClick={() => setSearchFilters(!searchFilters)}
        cursor='pointer'
        bg='gray.100'
        borderBottom='1px'
        borderColor='gray.200'
        p='2'
        fontWeight='black'
        fontSize='lg'
        justifyContent='center'
        alignItems='center'
      >
        <Text>Search Property By Filters</Text>
        <Icon paddingLeft='2' w='7' as={BsFilter} />
      </Flex>
      {searchFilters && <SearchFilters />}
      <Text fontSize='2xl' p='4' fontWeight='bold'>
        Properties {searchParams.get('purpose') || 'for-rent'}
      </Text>
      <Flex flexWrap='wrap'>
        {properties.map((property) => (
          <Property property={property} key={property.id} />
        ))}
      </Flex>
      {properties.length === 0 && (
        <Flex justifyContent='center' alignItems='center' flexDir='column' marginTop='5' marginBottom='5'>
          <Image src={noresult} alt='No results' />
          <Text fontSize='xl' marginTop='3'>
            No Result Found.
          </Text>
        </Flex>
      )}
    </Box>
  );
}

export default function Search() {
  return (
    <Suspense fallback={<Box p='4'>Loading...</Box>}>
      <SearchContent />
    </Suspense>
  );
}
