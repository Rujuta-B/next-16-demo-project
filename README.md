# Real Estate Website - Next.js 16

A modern real estate platform built with **Next.js 16** showcasing all major framework features including Partial Prerendering, Server Actions, Streaming, Image Optimization, and more.

## ✨ Features

### Next.js 16 Implementation
- ✅ **Partial Prerendering (PPR)** - Fast static + dynamic content
- ✅ **React Compiler** - Automatic performance optimization
- ✅ **Server Actions** - Form handling without API routes
- ✅ **Streaming & Suspense** - Progressive content delivery
- ✅ **Image Optimization** - AVIF/WebP with responsive sizes
- ✅ **Middleware** - A/B testing & geo-targeting
- ✅ **Analytics** - Event tracking & metrics
- ✅ **Turbopack** - Faster builds
- ✅ **Edge Runtime** - Fast request handling

### Real Estate Features
- 🏠 Browse rental and sale properties
- 🔍 Advanced search with filters
- 📱 Responsive design
- 💾 Save properties to favorites
- 📧 Contact agent via forms
- 📅 Schedule property tours
- 🗺️ Location-based filtering
- ⭐ Property ratings and reviews
- 👤 Agent profiles

## 🚀 Quick Start

### Prerequisites
- Node.js 18.17+
- npm or yarn

### Installation

```bash
# Clone repository
git clone <repo-url>
cd projects_realestate-main

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## 📋 Project Structure

```
app/
├── actions/              # Server Actions
├── api/                  # API routes with dummy data
├── property/             # Property detail pages
├── search/               # Search page
├── layout.tsx            # Root layout
└── page.tsx              # Home page

components/
├── OptimizedImage.tsx    # Image optimization wrapper
├── PropertyCard.tsx      # Property list item
├── PropertyContactForm.tsx # Form with Server Actions
├── SearchFiltersServer.tsx # Search filters
└── SuspenseBoundaries.tsx # Suspense wrappers

lib/
├── analytics.ts          # Event tracking
├── dummyData.ts          # Property data generation
└── properties.ts         # Legacy utilities

middleware.ts             # Request handling
next.config.js            # Next.js configuration
```

## 🔌 API Endpoints

### Properties List
```
GET /api/properties?purpose=rent&minPrice=1000&maxPrice=3000&city=New%20York
```

### Property Details
```
GET /api/properties/:id
```

## 📖 Documentation

For detailed documentation on all Next.js 16 features implemented, see [NEXTJS16_FEATURES.md](./NEXTJS16_FEATURES.md).

## 🎯 Key Implementation Details

### 1. Dummy Data Generation
All data is generated dynamically with realistic property information:
- 50+ properties with varied details
- Random amenities and features
- Realistic pricing and locations
- Agent information

### 2. Server Actions
Form submissions are handled through Server Actions:
```tsx
// In components
const result = await submitContactForm(formData);

// Server execution
'use server';
export async function submitContactForm(data) {
  // Direct database access, no API overhead
}
```

### 3. Streaming
Progressive content loading for fast first paint:
```tsx
<Suspense fallback={<Skeleton />}>
  <FeaturedProperties /> {/* Streams while loading */}
</Suspense>
```

### 4. Middleware
Request-level handling for A/B tests and geo-targeting:
```typescript
export function middleware(request: NextRequest) {
  // Assign A/B test variant
  // Extract geo-location
  // Add analytics headers
}
```

## 📊 Analytics

The app automatically tracks:
- Page views
- Property views
- Search queries
- Filter changes
- Form submissions
- Button clicks
- Performance metrics

View events in browser console during development.

## 🛠️ Technologies

- **Framework**: Next.js 16
- **UI Library**: Chakra UI
- **Icons**: React Icons
- **Language**: TypeScript
- **Styling**: Emotion (via Chakra UI)
- **Image Optimization**: Next.js Image component

## 📈 Performance

Leveraging Next.js 16 features for optimal performance:
- **Partial Prerendering**: Static parts cached, dynamic parts streamed
- **Image Optimization**: Automatic format selection & compression
- **React Compiler**: Automatic memoization reduces re-renders
- **Middleware**: Edge-level A/B testing with minimal latency
- **Streaming**: Progressive rendering for faster perceived load time

## 🔐 Security

- Server Actions for secure form handling
- No sensitive data in client-side code
- CSRF protection via Next.js built-in
- Input validation on server

## 📱 Responsive Design

- Mobile-first approach
- Tablet and desktop optimizations
- Responsive images and layouts
- Touch-friendly interactions

## 🧪 Testing

Run the development server and test:
1. Home page with featured listings
2. Search with various filters
3. Property details page
4. Contact form submission
5. Save property to favorites

## 🐛 Troubleshooting

### Build Errors
```bash
# Clear Next.js cache
rm -rf .next

# Rebuild
npm run build
```

### Image Loading Issues
- Check `next.config.js` image domains
- Verify remote patterns are configured
- Check image URLs are accessible

### Turbopack Issues
If experiencing issues, disable in `next.config.js`:
```javascript
experimental: {
  turbopack: false
}
```

## 📚 Learning Resources

- [Next.js 16 Documentation](https://nextjs.org/docs)
- [React Server Components](https://react.dev/reference/react/experimental_useTransitionoptional)
- [Chakra UI Docs](https://chakra-ui.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🚀 Deployment

### Vercel (Recommended)
```bash
vercel deploy
```

### Self-hosted
```bash
npm run build
npm run start
```

## 📝 License

MIT

## 👨‍💻 Author

Built as a showcase of Next.js 16 features for real estate applications.

---

**Happy building! 🎉**
