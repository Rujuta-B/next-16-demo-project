import { Suspense } from 'react';
import Link from 'next/link';
import { Box, Button, Flex, Heading, Text, Container } from '@chakra-ui/react';
import PropertyCard from '@/components/PropertyCard';
import LinkButton from '@/components/LinkButton';
import {
  PropertyListSuspense,
} from '@/components/SuspenseBoundaries';
import { generateDummyProperties } from '@/lib/dummyData';

// Cache Server Components for Partial Prerendering
export const experimental_cacheComponent = true;

// Featured Rentals Component (Server Component)
async function FeaturedRentals() {
  // Simulate fetching data
  await new Promise((resolve) => setTimeout(resolve, 500));

  const rentals = generateDummyProperties('rent', 100).slice(0, 3);

  return (
    <Box mb="10">
      <Flex justifyContent="space-between" alignItems="center" mb="4">
        <Heading size="md">Featured Rentals</Heading>
        <LinkButton href="/rent" variant="link" colorScheme="blue">
          View all
        </LinkButton>
      </Flex>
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

// Featured Sales Component (Server Component)
async function FeaturedSales() {
  // Simulate fetching data
  await new Promise((resolve) => setTimeout(resolve, 700));

  const sales = generateDummyProperties('buy', 100).slice(0, 3);

  return (
    <Box mb="10">
      <Flex justifyContent="space-between" alignItems="center" mb="4">
        <Heading size="md">Featured Homes for Sale</Heading>
        <LinkButton href="/buy" variant="link" colorScheme="purple">
          View all
        </LinkButton>
      </Flex>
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

// Hero Section (Static, Cached)
function HeroSection() {
  return (
    <Box bg="blue.50" borderRadius="xl" p={{ base: '6', md: '10' }} mb="8">
      <Heading size="lg" mb="2">
        Find your next home in minutes
      </Heading>
      <Text color="gray.600" mb="4">
        Explore curated rentals and properties for sale with our Next.js 16 experience featuring streaming,
        optimized images, and server actions.
      </Text>
      <Flex gap="3" flexWrap="wrap">
        <Link href="/rent">
          <Button colorScheme="blue">
            Explore Renting
          </Button>
        </Link>
        <Link href="/buy">
          <Button variant="outline" colorScheme="purple">
            Explore Buying
          </Button>
        </Link>
        <Link href="/search">
          <Button variant="outline" colorScheme="green">
            Advanced Search
          </Button>
        </Link>
      </Flex>
    </Box>
  );
}

// Features Section
function FeaturesSection() {
  const features = [
    {
      title: 'Streaming Results',
      description: 'Properties load progressively for instant first paint',
    },
    {
      title: 'Optimized Images',
      description: 'AVIF & WebP formats automatically selected',
    },
    {
      title: 'Server Actions',
      description: 'Form submissions without API boilerplate',
    },
    {
      title: 'A/B Testing',
      description: 'Automatic variant assignment via middleware',
    },
  ];

  return (
    <Box bg="white" borderRadius="lg" p="6" mb="10">
      <Heading size="md" mb="6" textAlign="center">
        Built with Next.js 16 Features
      </Heading>
      <Flex wrap="wrap" gap="4">
        {features.map((feature) => (
          <Box
            key={feature.title}
            flex={{ base: '1 1 100%', md: '1 1 calc(50% - 8px)', lg: '1 1 calc(25% - 12px)' }}
            p="4"
            bg="gray.50"
            borderRadius="lg"
          >
            <Heading size="sm" mb="2">
              {feature.title}
            </Heading>
            <Text fontSize="sm" color="gray.600">
              {feature.description}
            </Text>
          </Box>
        ))}
      </Flex>
    </Box>
  );
}

// Main Home Page Component
export default function Home() {
  return (
    <Container maxW="container.xl" py={{ base: '6', md: '10' }}>
      <HeroSection />

      <FeaturesSection />

      {/* Featured Rentals with Suspense boundary */}
      <PropertyListSuspense>
        <FeaturedRentals />
      </PropertyListSuspense>

      {/* Featured Sales with Suspense boundary */}
      <PropertyListSuspense>
        <FeaturedSales />
      </PropertyListSuspense>

      {/* Newsletter Section */}
      <Box
        bg="gradient.to.r"
        bgGradient="linear(to-r, purple.500, blue.500)"
        borderRadius="lg"
        p="8"
        color="white"
        textAlign="center"
      >
        <Heading size="md" mb="2">
          Stay Updated
        </Heading>
        <Text mb="4">Get the latest property listings delivered to your inbox</Text>
        <Button bg="white" color="purple.500" _hover={{ bg: 'gray.100' }}>
          Subscribe
        </Button>
      </Box>
    </Container>
  );
}
