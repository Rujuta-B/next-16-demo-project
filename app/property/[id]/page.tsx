import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import {
  Box,
  Button,
  Container,
  Flex,
  Grid,
  GridItem,
  Heading,
  List,
  ListItem,
  Stack,
  Text,
  VStack,
} from '@chakra-ui/react';
import { FiPhone, FiMail, FiMapPin, FiShare2 } from 'react-icons/fi';
import { PropertyImage, AgentImage } from '@/components/OptimizedImage';
import { generateDummyProperties } from '@/lib/dummyData';
import PropertyContactForm from '@/components/PropertyContactForm';
import PropertyGallery from '@/components/PropertyGallery';
import SimilarProperties from '@/components/SimilarProperties';
import {
  PropertyDetailsSuspense,
  AgentInfoSuspense,
  SimilarPropertiesSuspense,
} from '@/components/SuspenseBoundaries';
import { analytics } from '@/lib/analytics';

export const experimental_cacheComponent = true;

type Props = {
  params: Promise<{ id: string }>;
};

async function PropertyDetailsContent({ propertyId }: { propertyId: string }) {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 400));

  const allProperties = generateDummyProperties(undefined, 100);
  const property = allProperties.find((p) => p.id === propertyId);

  if (!property) {
    notFound();
  }

  return (
    <Grid gap="6" gridTemplateColumns={{ base: '1fr', lg: '2fr 1fr' }}>
      {/* Property Details */}
      <Box>
        {/* Image Gallery */}
        <Box mb="6" position="relative" h="400px" borderRadius="lg" overflow="hidden">
          <PropertyImage
            src={property.image}
            alt={property.title}
            priority={true}
          />
        </Box>

        {/* Basic Info */}
        <Stack spacing="4" mb="6">
          <Box>
            <Flex justify="space-between" align="start" mb="2">
              <Box>
                <Heading size="lg" mb="2">
                  {property.title}
                </Heading>
                <Flex align="center" gap="2" color="gray.600" mb="2">
                  <FiMapPin />
                  <Text>{property.address}</Text>
                </Flex>
              </Box>
              <Button
                leftIcon={<FiShare2 />}
                variant="outline"
                size="sm"
                onClick={() => analytics.trackButtonClick('share_property_detail')}
              >
                Share
              </Button>
            </Flex>

            <Heading size="xl" color="blue.600" mb="4">
              {property.purpose === 'rent'
                ? `$${property.price.toLocaleString()}/month`
                : `$${property.price.toLocaleString()}`}
            </Heading>

            {property.rating > 0 && (
              <Box mb="4">
                <Text>
                  ⭐ {property.rating.toFixed(1)}/5 · {property.reviews} reviews
                </Text>
              </Box>
            )}
          </Box>

          {/* Key Features */}
          <Grid gridTemplateColumns="repeat(3, 1fr)" gap="4" p="4" bg="gray.50" borderRadius="lg">
            <Box textAlign="center">
              <Text fontWeight="bold" fontSize="lg">
                {property.beds}
              </Text>
              <Text fontSize="sm" color="gray.600">
                Bedrooms
              </Text>
            </Box>
            <Box textAlign="center">
              <Text fontWeight="bold" fontSize="lg">
                {property.baths}
              </Text>
              <Text fontSize="sm" color="gray.600">
                Bathrooms
              </Text>
            </Box>
            <Box textAlign="center">
              <Text fontWeight="bold" fontSize="lg">
                {property.area.toLocaleString()}
              </Text>
              <Text fontSize="sm" color="gray.600">
                Sq Ft
              </Text>
            </Box>
          </Grid>

          {/* Description */}
          <Box>
            <Heading size="md" mb="3">
              About this property
            </Heading>
            <Text color="gray.700" lineHeight="1.8">
              {property.description}
            </Text>
          </Box>

          {/* Property Details */}
          <Box>
            <Heading size="md" mb="3">
              Property Details
            </Heading>
            <Grid gridTemplateColumns={{ base: '1fr', md: '1fr 1fr' }} gap="4">
              <Box>
                <Text fontSize="sm" color="gray.600">
                  Year Built
                </Text>
                <Text fontWeight="bold">{property.yearBuilt}</Text>
              </Box>
              <Box>
                <Text fontSize="sm" color="gray.600">
                  Property Type
                </Text>
                <Text fontWeight="bold" textTransform="capitalize">
                  {property.type}
                </Text>
              </Box>
              <Box>
                <Text fontSize="sm" color="gray.600">
                  Parking
                </Text>
                <Text fontWeight="bold">{property.parking} spaces</Text>
              </Box>
              <Box>
                <Text fontSize="sm" color="gray.600">
                  Listed
                </Text>
                <Text fontWeight="bold">Recently</Text>
              </Box>
            </Grid>
          </Box>

          {/* Amenities */}
          <Box>
            <Heading size="md" mb="3">
              Amenities
            </Heading>
            <Grid gridTemplateColumns={{ base: '1fr', md: '1fr 1fr' }} gap="2">
              {property.amenities.map((amenity) => (
                <Flex align="center" key={amenity} gap="2">
                  <Box w="2" h="2" bg="blue.500" borderRadius="full" />
                  <Text>{amenity}</Text>
                </Flex>
              ))}
            </Grid>
          </Box>
        </Stack>
      </Box>

      {/* Sidebar */}
      <VStack spacing="6" align="stretch">
        {/* Contact Form */}
        <Suspense fallback={<Box bg="gray.100" h="96" borderRadius="lg" />}>
          <PropertyContactForm propertyId={propertyId} />
        </Suspense>

        {/* Agent Info */}
        <AgentInfoSuspense>
          <Box p="4" bg="white" borderRadius="lg" borderWidth="1px">
            <Heading size="sm" mb="4">
              Listed by
            </Heading>
            <Flex align="center" gap="3" mb="4">
              <AgentImage src={property.agent.image} alt={property.agent.name} />
              <Box>
                <Heading size="sm">{property.agent.name}</Heading>
                <Text fontSize="sm" color="gray.600">
                  Real Estate Agent
                </Text>
              </Box>
            </Flex>

            <VStack spacing="2" align="stretch">
              <Button leftIcon={<FiPhone />} variant="solid" colorScheme="blue" size="sm">
                {property.agent.phone}
              </Button>
              <Button leftIcon={<FiMail />} variant="outline" colorScheme="blue" size="sm">
                Contact Agent
              </Button>
            </VStack>
          </Box>
        </AgentInfoSuspense>

        {/* Location Map Placeholder */}
        <Box p="4" bg="white" borderRadius="lg" borderWidth="1px">
          <Heading size="sm" mb="3">
            Location
          </Heading>
          <Box bg="gray.200" h="200px" borderRadius="lg" display="flex" alignItems="center" justifyContent="center">
            <Text color="gray.600">Map view would appear here</Text>
          </Box>
        </Box>
      </VStack>
    </Grid>
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const allProperties = generateDummyProperties(undefined, 100);
  const property = allProperties.find((p) => p.id === id);

  if (!property) {
    return {
      title: 'Property Not Found',
    };
  }

  return {
    title: property.title,
    description: property.description,
    openGraph: {
      title: property.title,
      description: property.description,
      images: [property.image],
    },
  };
}

// Generate static params for a few properties for build-time validation
export async function generateStaticParams() {
  const properties = generateDummyProperties(undefined, 5);
  return properties.map((property) => ({
    id: property.id,
  }));
}

export default async function PropertyDetailPage({ params }: Props) {
  const { id } = await params;

  return (
    <Container maxW="container.xl" py="6">
      {/* Property Details with Suspense */}
      <PropertyDetailsSuspense>
        <PropertyDetailsContent propertyId={id} />
      </PropertyDetailsSuspense>

      {/* Similar Properties */}
      <Box mt="12">
        <Heading size="lg" mb="6">
          Similar Properties
        </Heading>
        <SimilarPropertiesSuspense>
          <SimilarProperties propertyId={id} />
        </SimilarPropertiesSuspense>
      </Box>
    </Container>
  );
}
