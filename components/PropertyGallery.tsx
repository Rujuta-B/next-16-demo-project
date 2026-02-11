'use client';

import { Box, Flex } from '@chakra-ui/react';
import { useState } from 'react';
import { PropertyImage } from './OptimizedImage';

interface PropertyGalleryProps {
  images: string[];
  title: string;
}

export default function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const [mainImage, setMainImage] = useState(images[0]);

  return (
    <Box>
      <Box position="relative" h="400px" mb="4" borderRadius="lg" overflow="hidden">
        <PropertyImage src={mainImage} alt={title} priority={true} />
      </Box>

      {images.length > 1 && (
        <Flex gap="2" overflowX="auto" pb="2">
          {images.map((img, idx) => (
            <Box
              key={idx}
              w="80px"
              h="80px"
              minW="80px"
              cursor="pointer"
              borderRadius="lg"
              overflow="hidden"
              borderWidth={mainImage === img ? '2px' : '0px'}
              borderColor="blue.500"
              onClick={() => setMainImage(img)}
            >
              <PropertyImage src={img} alt={`${title} ${idx}`} />
            </Box>
          ))}
        </Flex>
      )}
    </Box>
  );
}
