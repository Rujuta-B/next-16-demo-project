'use client';

import { Box, Button, FormControl, FormLabel, Input, Select, Stack, VStack } from '@chakra-ui/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { analytics } from '@/lib/analytics';

export default function SearchFiltersServer() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState({
    minPrice: searchParams?.get('minPrice') || '',
    maxPrice: searchParams?.get('maxPrice') || '',
    minBeds: searchParams?.get('minBeds') || '',
    city: searchParams?.get('city') || '',
    type: searchParams?.get('type') || '',
    search: searchParams?.get('search') || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
    analytics.trackFilterChange(name, value);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    const queryParams = new URLSearchParams();

    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        queryParams.append(key, value);
      }
    });

    analytics.trackSearch(filters);

    router.push(`/search?${queryParams.toString()}`);
  };

  const handleReset = () => {
    setFilters({
      minPrice: '',
      maxPrice: '',
      minBeds: '',
      city: '',
      type: '',
      search: '',
    });
    router.push('/search');
    analytics.trackButtonClick('reset_filters');
  };

  return (
    <Box
      as="form"
      onSubmit={handleSearch}
      p="4"
      bg="white"
      borderRadius="lg"
      boxShadow="sm"
      borderWidth="1px"
    >
      <VStack spacing="4" align="stretch">
        <FormControl>
          <FormLabel fontSize="sm" fontWeight="bold">
            Search
          </FormLabel>
          <Input
            placeholder="Address or property name"
            name="search"
            value={filters.search}
            onChange={handleChange}
            size="sm"
          />
        </FormControl>

        <FormControl>
          <FormLabel fontSize="sm" fontWeight="bold">
            Min Price
          </FormLabel>
          <Input
            type="number"
            placeholder="Min price"
            name="minPrice"
            value={filters.minPrice}
            onChange={handleChange}
            size="sm"
          />
        </FormControl>

        <FormControl>
          <FormLabel fontSize="sm" fontWeight="bold">
            Max Price
          </FormLabel>
          <Input
            type="number"
            placeholder="Max price"
            name="maxPrice"
            value={filters.maxPrice}
            onChange={handleChange}
            size="sm"
          />
        </FormControl>

        <FormControl>
          <FormLabel fontSize="sm" fontWeight="bold">
            Min Bedrooms
          </FormLabel>
          <Select
            name="minBeds"
            value={filters.minBeds}
            onChange={handleChange}
            size="sm"
            placeholder="All"
          >
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
            <option value="5">5+</option>
          </Select>
        </FormControl>

        <FormControl>
          <FormLabel fontSize="sm" fontWeight="bold">
            City
          </FormLabel>
          <Select
            name="city"
            value={filters.city}
            onChange={handleChange}
            size="sm"
            placeholder="All"
          >
            <option value="New York">New York</option>
            <option value="Los Angeles">Los Angeles</option>
            <option value="Chicago">Chicago</option>
            <option value="Houston">Houston</option>
            <option value="Phoenix">Phoenix</option>
            <option value="Miami">Miami</option>
            <option value="Boston">Boston</option>
            <option value="Seattle">Seattle</option>
          </Select>
        </FormControl>

        <FormControl>
          <FormLabel fontSize="sm" fontWeight="bold">
            Property Type
          </FormLabel>
          <Select
            name="type"
            value={filters.type}
            onChange={handleChange}
            size="sm"
            placeholder="All"
          >
            <option value="apartment">Apartment</option>
            <option value="villa">Villa</option>
            <option value="townhouse">Townhouse</option>
            <option value="studio">Studio</option>
            <option value="penthouse">Penthouse</option>
          </Select>
        </FormControl>

        <Stack spacing="2" pt="2">
          <Button type="submit" colorScheme="blue" size="sm" w="full">
            Search
          </Button>
          <Button type="button" variant="outline" size="sm" w="full" onClick={handleReset}>
            Reset
          </Button>
        </Stack>
      </VStack>
    </Box>
  );
}
