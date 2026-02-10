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

type PropertyItem = any;

function SearchContent() {
  const searchParams = useSearchParams();
  const params = searchParams ?? new URLSearchParams();
  const [searchFilters, setSearchFilters] = useState(false);
  const [properties, setProperties] = useState<PropertyItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      try {
        const purpose = params.get('purpose') || 'for-rent';
        const rentFrequency = params.get('rentFrequency') || 'yearly';
        const minPrice = params.get('minPrice') || '0';
        const maxPrice = params.get('maxPrice') || '1000000';
        const roomsMin = params.get('roomsMin') || '0';
        const bathsMin = params.get('bathsMin') || '0';
        const sort = params.get('sort') || 'price-desc';
        const areaMax = params.get('areaMax') || '35000';
        const locationExternalIDs = params.get('locationExternalIDs') || '5002';
        const categoryExternalID = params.get('categoryExternalID') || '4';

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
  }, [params]);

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
        Properties {params.get('purpose') || 'for-rent'}
      </Text>
      <Flex flexWrap='wrap'>
        {properties.map((property, index) => (
          <Property property={property} key={property?.id ?? property?.externalID ?? index} />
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
