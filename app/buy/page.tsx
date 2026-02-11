import { Suspense } from 'react';
import { Box, Container, Heading, Flex } from '@chakra-ui/react';
import PropertyCard from '@/components/PropertyCard';
import { PropertyListSuspense } from '@/components/SuspenseBoundaries';
import { generateDummyProperties } from '@/lib/dummyData';

export const experimental_cacheComponent = true;

async function PropertiesForSale() {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 400));
  const sales = generateDummyProperties('buy', 100);

  return (
    <Box>
      <Heading size="md" mb="6">
        {sales.length} Properties Available for Sale
      </Heading>
      <Flex wrap="wrap" gap="4">
        {sales.map((property) => (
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

export default function BuyPage() {
  return (
    <Container maxW="container.xl" py="6">
      <Box mb="8">
        <Heading size="lg" mb="2">
          Properties for Sale
        </Heading>
        <Box color="gray.600">
          Find your perfect home with curated listings across top communities.
        </Box>
      </Box>

      <PropertyListSuspense>
        <PropertiesForSale />
      </PropertyListSuspense>
    </Container>
  );
}
