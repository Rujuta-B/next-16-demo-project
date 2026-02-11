/**
 * Layout.tsx - Main app layout with Partial Prerendering
 * This layout will be partially prerendered for fast static serving
 * while allowing dynamic sections to be server-rendered
 */

import { Suspense } from 'react';
import { Box } from '@chakra-ui/react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface LayoutProps {
  children: React.ReactNode;
}

// This component will be prerendered statically
function StaticHeader() {
  return (
    <Box bg="white" boxShadow="sm" position="sticky" top="0" zIndex={10}>
      <Navbar />
    </Box>
  );
}

// Footer that can be prerendered
function StaticFooter() {
  return (
    <Box bg="gray.900" color="white" mt="12">
      <Footer />
    </Box>
  );
}

// Main layout component with PPR
export default function AppLayout({ children }: LayoutProps) {
  return (
    <Box display="flex" flexDirection="column" minH="100vh">
      {/* Static header - prerendered */}
      <Suspense
        fallback={
          <Box h="16" bg="gray.100" />
        }
      >
        <StaticHeader />
      </Suspense>

      {/* Dynamic content - server-rendered/streamed */}
      <Box flex="1" bg="gray.50">
        <Suspense fallback={<Box p="4">Loading...</Box>}>
          {children}
        </Suspense>
      </Box>

      {/* Static footer - prerendered */}
      <Suspense
        fallback={
          <Box h="24" bg="gray.100" />
        }
      >
        <StaticFooter />
      </Suspense>
    </Box>
  );
}
