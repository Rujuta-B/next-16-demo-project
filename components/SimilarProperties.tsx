import { Box, Flex } from '@chakra-ui/react';
import PropertyCard from './PropertyCard';
import { generateDummyProperties, filterProperties } from '@/lib/dummyData';

interface SimilarPropertiesProps {
  propertyId: string;
}

export default async function SimilarProperties({ propertyId }: SimilarPropertiesProps) {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 200));

  const allProperties = generateDummyProperties(undefined, 100);
  const currentProperty = allProperties.find((p) => p.id === propertyId);

  if (!currentProperty) {
    return null;
  }

  // Find similar properties with similar features
  let similarProperties = filterProperties(allProperties, {
    type: currentProperty.type,
    city: currentProperty.city,
  }).filter((p) => p.id !== propertyId);

  // If not enough similar properties, just get other properties
  if (similarProperties.length < 4) {
    similarProperties = allProperties
      .filter((p) => p.id !== propertyId)
      .sort(() => Math.random() - 0.5)
      .slice(0, 4);
  } else {
    similarProperties = similarProperties.slice(0, 4);
  }

  return (
    <Flex wrap="wrap" gap="4">
      {similarProperties.map((property) => (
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
  );
}
