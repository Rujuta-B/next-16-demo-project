import { Suspense } from 'react';
import { Box, Container, Heading, Flex } from '@chakra-ui/react';
import PropertyCard from '@/components/PropertyCard';
import { PropertyListSuspense } from '@/components/SuspenseBoundaries';
import { generateDummyProperties, filterProperties } from '@/lib/dummyData';
import SearchFiltersServer from '@/components/SearchFiltersServer';

export const experimental_cacheComponent = true;

type SearchPageProps = {
  searchParams: Promise<{
    minPrice?: string;
    maxPrice?: string;
    minBeds?: string;
    city?: string;
    type?: string;
    search?: string;
  }>;
};

async function SearchResults({
  minPrice,
  maxPrice,
  minBeds,
  city,
  type,
  search,
}: {
  minPrice?: string;
  maxPrice?: string;
  minBeds?: string;
  city?: string;
  type?: string;
  search?: string;
}) {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  let properties = generateDummyProperties(undefined, 100);

  properties = filterProperties(properties, {
    minPrice: minPrice ? Number(minPrice) : undefined,
    maxPrice: maxPrice ? Number(maxPrice) : undefined,
    minBeds: minBeds ? Number(minBeds) : undefined,
    city,
    type: type as any,
    search,
  });

  return (
    <Box>
      <Heading size="md" mb="6">
        {properties.length} properties found
      </Heading>
      <Flex wrap="wrap" gap="4">
        {properties.length > 0 ? (
          properties.map((property) => (
            <PropertyCard
              key={property.id}
              id={property.id}
              title={property.title}
              purpose={property.purpose}
              price={property.price}
              address={property.address}
              beds={property.beds}
              baths={property.baths}
              area={property.area}
              image={property.image}
              rating={property.rating}
              reviews={property.reviews}
            />
          ))
        ) : (
          <Box w="full" p="8" textAlign="center" color="gray.500">
            No properties found matching your criteria
          </Box>
        )}
      </Flex>
    </Box>
  );
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <Container maxW="container.xl" py="6">
      <Heading mb="6">Advanced Property Search</Heading>

      <Flex gap="6">
        {/* Filters Sidebar */}
        <Box w={{ base: '100%', md: '250px' }} flexShrink={0}>
          <Suspense fallback={<Box bg="gray.100" h="96" borderRadius="lg" />}>
            <SearchFiltersServer />
          </Suspense>
        </Box>

        {/* Results Section */}
        <Box flex="1">
          <PropertyListSuspense>
            <SearchResultsWrapper searchParams={searchParams} />
          </PropertyListSuspense>
        </Box>
      </Flex>
    </Container>
  );
}

async function SearchResultsWrapper({ searchParams }: { searchParams: Promise<any> }) {
  const params = await searchParams;
  return (
    <SearchResults
      minPrice={params.minPrice}
      maxPrice={params.maxPrice}
      minBeds={params.minBeds}
      city={params.city}
      type={params.type}
      search={params.search}
    />
  );
}
