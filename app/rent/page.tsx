import { Suspense } from 'react';
import { Box, Container, Heading, Flex } from '@chakra-ui/react';
import PropertyCard from '@/components/PropertyCard';
import { PropertyListSuspense } from '@/components/SuspenseBoundaries';
import { generateDummyProperties } from '@/lib/dummyData';

export const experimental_cacheComponent = true;

async function RentalListings() {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 400));
  const rentals = generateDummyProperties('rent', 100);

  return (
    <Box>
      <Heading size="md" mb="6">
        {rentals.length} Properties Available for Rent
      </Heading>
      <Flex wrap="wrap" gap="4">
        {rentals.map((property) => (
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
        ))}
      </Flex>
    </Box>
  );
}

export default function RentPage() {
  return (
    <Container maxW="container.xl" py="6">
      <Box mb="8">
        <Heading size="lg" mb="2">
          Properties for Rent
        </Heading>
        <Box color="gray.600">
          Explore our curated selection of rental properties across major cities.
        </Box>
      </Box>

      <PropertyListSuspense>
        <RentalListings />
      </PropertyListSuspense>
    </Container>
  );
}
