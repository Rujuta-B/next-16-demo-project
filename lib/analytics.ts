'use client';

/**
 * Next.js 16 Analytics Integration
 * Tracks user interactions and events
 */

interface AnalyticsEvent {
  event: string;
  properties?: Record<string, any>;
  timestamp?: number;
}

class RealtorAnalytics {
  private sessionId: string;
  private userId?: string;
  private pageLoadTime: number = 0;

  constructor() {
    // Only initialize in browser environment
    if (typeof window !== 'undefined') {
      this.sessionId = this.generateSessionId();
      this.pageLoadTime = performance.now();
    } else {
      this.sessionId = '';
      this.pageLoadTime = 0;
    }
  }

  /**
   * Generate unique session ID
   */
  private generateSessionId(): string {
    if (typeof window === 'undefined') return '';
    
    const existing = localStorage.getItem('session_id');
    if (existing) return existing;

    const sessionId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('session_id', sessionId);
    return sessionId;
  }

  /**
   * Set user ID for tracking
   */
  setUserId(userId: string) {
    if (typeof window === 'undefined') return;
    
    this.userId = userId;
    localStorage.setItem('user_id', userId);
  }

  /**
   * Track page view
   */
  trackPageView(pageName: string, properties?: Record<string, any>) {
    this.trackEvent('page_view', {
      page: pageName,
      ...properties,
    });
  }

  /**
   * Track property view
   */
  trackPropertyView(propertyId: string, title: string, price: number) {
    this.trackEvent('property_viewed', {
      property_id: propertyId,
      property_title: title,
      property_price: price,
    });
  }

  /**
   * Track search
   */
  trackSearch(filters: Record<string, any>) {
    this.trackEvent('search_performed', {
      filters,
      filter_count: Object.keys(filters).length,
    });
  }

  /**
   * Track property filter interaction
   */
  trackFilterChange(filterType: string, value: any) {
    this.trackEvent('filter_changed', {
      filter_type: filterType,
      filter_value: value,
    });
  }

  /**
   * Track form submission
   */
  trackFormSubmit(formType: string, success: boolean) {
    this.trackEvent('form_submitted', {
      form_type: formType,
      success,
    });
  }

  /**
   * Track tour scheduling
   */
  trackTourScheduled(propertyId: string, date: string) {
    this.trackEvent('tour_scheduled', {
      property_id: propertyId,
      scheduled_date: date,
    });
  }

  /**
   * Track property saved/unsaved
   */
  trackPropertySave(propertyId: string, saved: boolean) {
    this.trackEvent('property_saved', {
      property_id: propertyId,
      action: saved ? 'saved' : 'unsaved',
    });
  }

  /**
   * Track button clicks
   */
  trackButtonClick(buttonName: string, properties?: Record<string, any>) {
    this.trackEvent('button_clicked', {
      button_name: buttonName,
      ...properties,
    });
  }

  /**
   * Generic event tracking
   */
  trackEvent(eventName: string, properties?: Record<string, any>) {
    // Only track in browser
    if (typeof window === 'undefined') return;
    
    const event: AnalyticsEvent = {
      event: eventName,
      properties: {
        session_id: this.sessionId,
        user_id: this.userId,
        timestamp: Date.now(),
        url: window.location.href,
        ...properties,
      },
    };

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('[Analytics Event]', event);
    }

    // Send to analytics endpoint (for production)
    if (typeof window !== 'undefined') {
      // Use sendBeacon for reliability
      const beacon = new Blob([JSON.stringify(event)], { type: 'application/json' });
      // In production, you would send this to your analytics server
      // navigator.sendBeacon('/api/analytics', beacon);
    }
  }

  /**
   * Get page performance metrics
   */
  getPerformanceMetrics() {
    if (typeof window === 'undefined') return null;

    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;

    return {
      page_load_time: pageLoadTime,
      dom_content_loaded: perfData.domContentLoadedEventEnd - perfData.navigationStart,
      first_paint: (performance as any).getEntriesByName('first-paint')[0]?.startTime || 0,
      first_contentful_paint:
        (performance as any).getEntriesByName('first-contentful-paint')[0]?.startTime || 0,
    };
  }

  /**
   * Track performance metrics
   */
  trackPerformance() {
    const metrics = this.getPerformanceMetrics();
    if (metrics) {
      this.trackEvent('performance_metrics', metrics);
    }
  }
}

// Create singleton instance
export const analytics = new RealtorAnalytics();

/**
 * Hook to use analytics in components
 */
export function useAnalytics() {
  return analytics;
}
