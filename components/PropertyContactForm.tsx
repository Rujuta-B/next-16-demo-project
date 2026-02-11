'use client';

import { Box, Button, FormControl, FormLabel, Input, Textarea, VStack, useToast } from '@chakra-ui/react';
import { useState } from 'react';
import { submitContactForm } from '@/app/actions/propertyActions';
import { analytics } from '@/lib/analytics';

interface PropertyContactFormProps {
  propertyId: string;
}

export default function PropertyContactForm({ propertyId }: PropertyContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const toast = useToast();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsSubmitting(true);
    try {
      const result = await submitContactForm({
        ...formData,
        propertyId,
      });

      if (result.success) {
        analytics.trackFormSubmit('property_inquiry', true);
        toast({
          title: 'Success',
          description: result.message,
          status: 'success',
          duration: 5,
          isClosable: true,
        });

        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: '',
        });
      } else {
        analytics.trackFormSubmit('property_inquiry', false);
        toast({
          title: 'Error',
          description: result.error,
          status: 'error',
          duration: 5,
          isClosable: true,
        });
      }
    } catch (error) {
      console.error('Form submission error:', error);
      toast({
        title: 'Error',
        description: 'Failed to submit form. Please try again.',
        status: 'error',
        duration: 5,
        isClosable: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box
      as="form"
      onSubmit={handleSubmit}
      p="6"
      bg="white"
      borderRadius="lg"
      borderWidth="1px"
      boxShadow="sm"
    >
      <VStack spacing="4">
        <FormControl isRequired>
          <FormLabel>Name</FormLabel>
          <Input
            name="name"
            placeholder="Your full name"
            value={formData.name}
            onChange={handleChange}
            disabled={isSubmitting}
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Email</FormLabel>
          <Input
            name="email"
            type="email"
            placeholder="your@email.com"
            value={formData.email}
            onChange={handleChange}
            disabled={isSubmitting}
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Phone</FormLabel>
          <Input
            name="phone"
            type="tel"
            placeholder="+1 (555) 000-0000"
            value={formData.phone}
            onChange={handleChange}
            disabled={isSubmitting}
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Message</FormLabel>
          <Textarea
            name="message"
            placeholder="Tell us about your interest..."
            rows={4}
            value={formData.message}
            onChange={handleChange}
            disabled={isSubmitting}
          />
        </FormControl>

        <Button
          type="submit"
          colorScheme="blue"
          w="full"
          isLoading={isSubmitting}
          loadingText="Sending..."
        >
          Send Inquiry
        </Button>
      </VStack>
    </Box>
  );
}
