'use server';

import { revalidatePath } from 'next/cache';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
  propertyId: string;
}

interface ScheduleTourData {
  propertyId: string;
  visitorName: string;
  visitorEmail: string;
  visitorPhone: string;
  preferredDate: string;
  preferredTime: string;
}

interface SavePropertyData {
  propertyId: string;
  userId: string;
}

// Simulate form submission delay
const SIMULATE_DELAY = 1000;

async function simulateDelay() {
  return new Promise((resolve) => setTimeout(resolve, SIMULATE_DELAY));
}

/**
 * Server Action: Submit contact form for property inquiry
 */
export async function submitContactForm(data: ContactFormData) {
  try {
    await simulateDelay();

    // Validate input
    if (!data.name || !data.email || !data.phone || !data.message) {
      return {
        success: false,
        error: 'All fields are required',
      };
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return {
        success: false,
        error: 'Invalid email address',
      };
    }

    // Simulate sending email/saving to database
    console.log('Contact form submitted:', data);

    // Revalidate relevant paths
    revalidatePath(`/property/${data.propertyId}`);

    return {
      success: true,
      message: 'Your inquiry has been sent successfully. The agent will contact you soon.',
    };
  } catch (error) {
    console.error('Error submitting contact form:', error);
    return {
      success: false,
      error: 'Failed to submit form. Please try again.',
    };
  }
}

/**
 * Server Action: Schedule a property tour
 */
export async function schedulePropertyTour(data: ScheduleTourData) {
  try {
    await simulateDelay();

    // Validate input
    if (!data.visitorName || !data.visitorEmail || !data.visitorPhone || !data.preferredDate) {
      return {
        success: false,
        error: 'All fields are required',
      };
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.visitorEmail)) {
      return {
        success: false,
        error: 'Invalid email address',
      };
    }

    // Validate date is in future
    const selectedDate = new Date(data.preferredDate);
    if (selectedDate < new Date()) {
      return {
        success: false,
        error: 'Please select a future date',
      };
    }

    console.log('Tour scheduled:', data);

    revalidatePath(`/property/${data.propertyId}`);

    return {
      success: true,
      message: 'Tour scheduled successfully! You will receive a confirmation email shortly.',
      tourId: `tour-${Date.now()}`,
    };
  } catch (error) {
    console.error('Error scheduling tour:', error);
    return {
      success: false,
      error: 'Failed to schedule tour. Please try again.',
    };
  }
}

/**
 * Server Action: Save/unsave property for user
 */
export async function toggleSaveProperty(data: SavePropertyData) {
  try {
    await simulateDelay();

    if (!data.propertyId || !data.userId) {
      return {
        success: false,
        error: 'Invalid request',
      };
    }

    // Simulate database operation
    const isSaved = Math.random() > 0.5;
    console.log(`Property ${data.propertyId} ${isSaved ? 'saved' : 'unsaved'} for user ${data.userId}`);

    revalidatePath(`/property/${data.propertyId}`);

    return {
      success: true,
      isSaved,
      message: isSaved ? 'Property saved to your favorites' : 'Property removed from favorites',
    };
  } catch (error) {
    console.error('Error toggling property save:', error);
    return {
      success: false,
      error: 'Failed to save property. Please try again.',
    };
  }
}

/**
 * Server Action: Update search preferences
 */
export async function updateSearchPreferences(
  userId: string,
  preferences: {
    minPrice?: number;
    maxPrice?: number;
    minBeds?: number;
    maxBeds?: number;
    cities?: string[];
  }
) {
  try {
    await simulateDelay();

    if (!userId) {
      return {
        success: false,
        error: 'User ID is required',
      };
    }

    console.log(`Search preferences updated for user ${userId}:`, preferences);

    revalidatePath('/search');

    return {
      success: true,
      message: 'Search preferences updated successfully',
    };
  } catch (error) {
    console.error('Error updating search preferences:', error);
    return {
      success: false,
      error: 'Failed to update preferences. Please try again.',
    };
  }
}
