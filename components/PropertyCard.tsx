'use client';

import Link from 'next/link';
import { Box, Flex, Text, Badge, Button, useToast, Spinner } from '@chakra-ui/react';
import { useState } from 'react';
import { FiHeart, FiShare2 } from 'react-icons/fi';
import { PropertyImage } from './OptimizedImage';
import { toggleSaveProperty } from '@/app/actions/propertyActions';
import { analytics } from '@/lib/analytics';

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
  rating?: number;
  reviews?: number;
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
  rating = 4.5,
  reviews = 0,
}: PropertyCardProps) {
  const [isSaved, setIsSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const toast = useToast();

  // Track property view
  const handlePropertyClick = () => {
    analytics.trackPropertyView(id, title, price);
  };

  // Handle save property with Server Action
  const handleSaveProperty = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    setIsSaving(true);
    try {
      const result = await toggleSaveProperty({
        propertyId: id,
        userId: 'user-123', // In real app, get from auth context
      });

      if (result.success && typeof result.isSaved === 'boolean') {
        setIsSaved(result.isSaved);
        analytics.trackPropertySave(id, result.isSaved);
        toast({
          title: result.message,
          status: 'success',
          duration: 3,
          isClosable: true,
        });
      } else {
        toast({
          title: 'Error',
          description: result.error || 'Failed to save property',
          status: 'error',
          duration: 3,
          isClosable: true,
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to save property',
        status: 'error',
        duration: 3,
        isClosable: true,
      });
    } finally {
      setIsSaving(false);
    }
  };

  // Handle share
  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    analytics.trackButtonClick('share_property', { property_id: id });

    if (navigator.share) {
      navigator.share({
        title,
        text: `Check out this ${purpose === 'rent' ? 'rental' : 'property for sale'}: ${title}`,
        url: window.location.href,
      });
    } else {
      toast({
        title: 'Share',
        description: 'Sharing is not supported on your device',
        status: 'info',
        duration: 3,
        isClosable: true,
      });
    }
  };

  return (
    <Box
      borderWidth="1px"
      borderRadius="lg"
      overflow="hidden"
      p="3"
      w={{ base: '100%', md: '48%', lg: '32%' }}
      _hover={{ boxShadow: 'lg', transform: 'translateY(-2px)' }}
      transition="all 0.2s"
    >
      <Link href={`/property/${id}`} onClick={handlePropertyClick}>
        <Box position="relative" w="full" h="200px" mb="3">
          <PropertyImage src={image} alt={title} />
          <Badge
            position="absolute"
            top="2"
            right="2"
            colorScheme={purpose === 'rent' ? 'blue' : 'purple'}
            zIndex={1}
          >
            {purpose === 'rent' ? 'For Rent' : 'For Sale'}
          </Badge>
        </Box>

        <Flex justifyContent="space-between" alignItems="start" mb="2">
          <Box flex="1">
            <Text fontWeight="bold" fontSize="lg">
              ${purpose === 'rent' ? `${price}/mo` : price.toLocaleString()}
            </Text>
            {rating > 0 && (
              <Text fontSize="sm" color="gray.600">
                ⭐ {rating.toFixed(1)} ({reviews} reviews)
              </Text>
            )}
          </Box>
        </Flex>

        <Text fontWeight="semibold" fontSize="md" mb="1" noOfLines={2}>
          {title}
        </Text>

        <Text fontSize="sm" color="gray.600" mb="3" noOfLines={1}>
          {address}
        </Text>

        <Flex justifyContent="space-between" fontSize="sm" color="gray.700" mb="3">
          <Text>🛏️ {beds} beds</Text>
          <Text>🚿 {baths} baths</Text>
          <Text>📐 {area.toLocaleString()} sqft</Text>
        </Flex>
      </Link>

      {/* Action buttons - Not wrapped in Link */}
      <Flex gap="2">
        <Button
          size="sm"
          variant="ghost"
          leftIcon={isSaving ? <Spinner size="sm" /> : <FiHeart fill={isSaved ? 'currentColor' : 'none'} />}
          onClick={handleSaveProperty}
          disabled={isSaving}
          colorScheme={isSaved ? 'red' : 'gray'}
          flex="1"
        >
          {isSaved ? 'Saved' : 'Save'}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          leftIcon={<FiShare2 />}
          onClick={handleShare}
          flex="1"
        >
          Share
        </Button>
      </Flex>
    </Box>
  );
}
