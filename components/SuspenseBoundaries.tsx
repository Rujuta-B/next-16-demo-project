import { Suspense } from 'react';
import { Box, Skeleton, SkeletonText } from '@chakra-ui/react';

/**
 * Loading skeleton for property cards
 */
export function PropertyCardSkeleton() {
  return (
    <Box borderWidth="1px" borderRadius="lg" overflow="hidden">
      <Skeleton height="200px" />
      <Box p="4">
        <SkeletonText noOfLines={3} spacing="4" skeletonHeight="2" />
      </Box>
    </Box>
  );
}

/**
 * Loading skeleton for property details
 */
export function PropertyDetailsSkeleton() {
  return (
    <Box>
      <Skeleton height="400px" mb="4" />
      <Box p="4">
        <SkeletonText noOfLines={5} spacing="4" skeletonHeight="2" />
      </Box>
    </Box>
  );
}

/**
 * Loading skeleton for filter section
 */
export function FilterSkeleton() {
  return (
    <Box p="4" borderWidth="1px" borderRadius="lg">
      <SkeletonText noOfLines={6} spacing="3" skeletonHeight="2" />
    </Box>
  );
}

/**
 * Suspense wrapper for property list
 */
export function PropertyListSuspense({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <Box display="grid" gridTemplateColumns="repeat(auto-fill, minmax(250px, 1fr))" gap="4">
          {Array.from({ length: 6 }).map((_, i) => (
            <PropertyCardSkeleton key={i} />
          ))}
        </Box>
      }
    >
      {children}
    </Suspense>
  );
}

/**
 * Suspense wrapper for property details
 */
export function PropertyDetailsSuspense({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<PropertyDetailsSkeleton />}>
      {children}
    </Suspense>
  );
}

/**
 * Suspense wrapper for property gallery
 */
export function PropertyGallerySuspense({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<Skeleton height="500px" />}>
      {children}
    </Suspense>
  );
}

/**
 * Suspense wrapper for agent information
 */
export function AgentInfoSuspense({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <Box p="4" borderWidth="1px" borderRadius="lg">
          <SkeletonText noOfLines={4} spacing="3" skeletonHeight="2" />
        </Box>
      }
    >
      {children}
    </Suspense>
  );
}

/**
 * Suspense wrapper for filters
 */
export function FiltersSuspense({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<FilterSkeleton />}>
      {children}
    </Suspense>
  );
}

/**
 * Suspense wrapper for similar properties
 */
export function SimilarPropertiesSuspense({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <Box display="grid" gridTemplateColumns="repeat(auto-fill, minmax(250px, 1fr))" gap="4">
          {Array.from({ length: 4 }).map((_, i) => (
            <PropertyCardSkeleton key={i} />
          ))}
        </Box>
      }
    >
      {children}
    </Suspense>
  );
}
