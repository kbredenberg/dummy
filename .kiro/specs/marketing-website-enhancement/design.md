# Design Document

## Overview

This design document outlines the architecture and implementation approach for transforming the existing Prismic-based SvelteKit website into a comprehensive marketing website. The enhancement includes four major features:

1. **Navigation Drawer System** - A mobile-first, left-sliding navigation drawer that replaces the current horizontal navigation
2. **Blog System** - Complete blog functionality with Prismic CMS integration, including listing pages, individual post pages, and homepage integration
3. **Testimonials System** - Customer testimonials managed through Prismic and displayed on the homepage
4. **Case Studies System** - Dedicated case studies pages with detailed project showcases

The design leverages the existing Prismic CMS infrastructure, SvelteKit routing, and Tailwind CSS styling to create a cohesive marketing website experience.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Prismic CMS                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │   Blog   │  │Testimonial│  │Case Study│  │Navigation│  │
│  │  Posts   │  │           │  │          │  │          │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    SvelteKit Application                     │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Prismic Client Layer                     │  │
│  │         (src/lib/prismicio.ts + routes)              │  │
│  └──────────────────────────────────────────────────────┘  │
│                            │                                 │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                  Component Layer                      │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐           │  │
│  │  │Navigation│  │  Blog    │  │Testimonial│           │  │
│  │  │  Drawer  │  │Components│  │Components │           │  │
│  │  └──────────┘  └──────────┘  └──────────┘           │  │
│  └──────────────────────────────────────────────────────┘  │
│                            │                                 │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                    Page Layer                         │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐           │  │
│  │  │ Homepage │  │Blog Pages│  │Case Study│           │  │
│  │  │          │  │          │  │  Pages   │           │  │
│  │  └──────────┘  └──────────┘  └──────────┘           │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Component Architecture

The application follows a layered architecture:

1. **Data Layer**: Prismic CMS stores all content with custom types for blog posts, testimonials, and case studies
2. **API Layer**: SvelteKit server-side load functions fetch data from Prismic using the Prismic client
3. **Component Layer**: Reusable Svelte components for navigation drawer, blog cards, testimonials, and case studies
4. **Page Layer**: SvelteKit routes that compose components and handle routing

## Components and Interfaces

### Navigation Drawer Component

**Location**: `src/lib/components/NavigationDrawer.svelte`

**Props**:

```typescript
{
  navigation: Content.NavigationDocument;
  settings: Content.SettingsDocument;
  isOpen: boolean;
  onClose: () => void;
}
```

**Features**:

- Slide-in animation from left side
- Semi-transparent backdrop overlay
- Close on backdrop click or close button
- Smooth CSS transitions
- Responsive design (full-width on mobile, fixed width on desktop)

**State Management**:

- Parent component manages `isOpen` state
- Drawer component receives state as prop and emits close events

### Blog Components

#### BlogCard Component

**Location**: `src/lib/components/BlogCard.svelte`

**Props**:

```typescript
{
  post: Content.BlogPostDocument;
  variant?: 'default' | 'compact';
}
```

**Features**:

- Displays featured image with fallback
- Shows title, excerpt, author, and date
- Clickable card that navigates to full post
- Responsive image handling
- Two variants for different layouts

#### BlogPostList Component

**Location**: `src/lib/components/BlogPostList.svelte`

**Props**:

```typescript
{
  posts: Content.BlogPostDocument[];
  title?: string;
  showAll?: boolean;
}
```

**Features**:

- Grid layout of blog cards
- Optional title heading
- Responsive grid (1 column mobile, 2-4 columns desktop)
- Empty state handling

### Testimonial Components

#### TestimonialCard Component

**Location**: `src/lib/components/TestimonialCard.svelte`

**Props**:

```typescript
{
	testimonial: Content.TestimonialDocument;
}
```

**Features**:

- Quote display with styling
- Author information (name, title, company)
- Optional author image with fallback
- Card-based design with shadow and border

#### TestimonialsSection Component

**Location**: `src/lib/components/TestimonialsSection.svelte`

**Props**:

```typescript
{
  testimonials: Content.TestimonialDocument[];
}
```

**Features**:

- Grid or carousel layout for testimonials
- Responsive design
- Conditional rendering (hide if no testimonials)

### Case Study Components

#### CaseStudyCard Component

**Location**: `src/lib/components/CaseStudyCard.svelte`

**Props**:

```typescript
{
	caseStudy: Content.CaseStudyDocument;
}
```

**Features**:

- Featured image display
- Title and client name
- Brief summary/excerpt
- Industry tag
- Clickable card navigation

## Data Models

### Blog Post Custom Type

**Prismic Custom Type ID**: `blog_post`

**Fields**:

```json
{
	"Main": {
		"uid": "UID",
		"title": "StructuredText (heading1)",
		"excerpt": "Text",
		"author": "Text",
		"publication_date": "Date",
		"featured_image": "Image",
		"category": "Select (dropdown)",
		"content": "RichText"
	},
	"SEO & Metadata": {
		"meta_title": "Text",
		"meta_description": "Text",
		"meta_image": "Image"
	}
}
```

**Route Configuration**:

```typescript
{ type: 'blog_post', path: '/blog/:uid' }
```

### Testimonial Custom Type

**Prismic Custom Type ID**: `testimonial`

**Fields**:

```json
{
	"Main": {
		"quote": "RichText",
		"author_name": "Text",
		"author_title": "Text",
		"author_company": "Text",
		"author_image": "Image",
		"display_order": "Number"
	}
}
```

**Note**: Testimonials are singleton-like but repeatable for multiple entries. They don't need individual pages, only listing functionality.

### Case Study Custom Type

**Prismic Custom Type ID**: `case_study`

**Fields**:

```json
{
	"Main": {
		"uid": "UID",
		"title": "StructuredText (heading1)",
		"client_name": "Text",
		"industry": "Select (dropdown)",
		"featured_image": "Image",
		"summary": "Text",
		"challenge": "RichText",
		"solution": "RichText",
		"results": "RichText",
		"content": "RichText"
	},
	"SEO & Metadata": {
		"meta_title": "Text",
		"meta_description": "Text",
		"meta_image": "Image"
	}
}
```

**Route Configuration**:

```typescript
{ type: 'case_study', path: '/case-studies/:uid' }
```

### Updated Navigation Custom Type

The existing navigation custom type will be extended to include the blog and case studies links:

```json
{
	"Main": {
		"links": {
			"type": "Group",
			"config": {
				"fields": {
					"label": "StructuredText",
					"link": "Link"
				}
			}
		}
	}
}
```

##

Correctness Properties

_A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees._

### Property Reflection

After analyzing all acceptance criteria, several properties can be consolidated:

- Properties 2.2, 5.2, and 7.2 all test that published content is queryable - these share the same pattern
- Properties 3.2, 4.2, 6.2, 8.2, 9.2, and 10.2 all test that rendered output includes required fields - these can be grouped by content type
- Properties 3.3 and 4.3 both test blog post navigation - these are redundant
- Properties 2.3 and 4.1 both involve ordering by date - 4.1 is more specific and subsumes the ordering aspect

### Navigation Drawer Properties

Property 1: Drawer state controls visibility
_For any_ navigation drawer component, when the open state is true, the drawer should be visible, and when false, it should be hidden
**Validates: Requirements 1.1, 1.3**

Property 2: All navigation links are rendered
_For any_ set of navigation links, when the drawer is open, all links from the navigation data should appear in the rendered output
**Validates: Requirements 1.2**

### Blog System Properties

Property 3: Published content is queryable
_For any_ published blog post, testimonial, or case study in Prismic, querying for that content type should return the published item
**Validates: Requirements 2.2, 5.2, 7.2**

Property 4: Blog posts ordered by date descending
_For any_ set of blog posts with different publication dates, querying blog posts should return them ordered from most recent to oldest
**Validates: Requirements 2.3**

Property 5: Homepage shows latest 4 posts
_For any_ set of published blog posts, the homepage should display exactly the 4 most recent posts (or all posts if fewer than 4 exist)
**Validates: Requirements 4.1**

Property 6: Rich text formatting preserved
_For any_ blog post or case study with rich text content containing headings, paragraphs, lists, and links, the rendered output should contain corresponding HTML elements for each formatting type
**Validates: Requirements 2.4, 7.4, 9.3, 10.3**

Property 7: Image metadata present
_For any_ blog post, testimonial, or case study with a featured or author image, the image data should include URL and alt text metadata
**Validates: Requirements 2.5, 5.4, 7.5**

Property 8: Blog card contains required fields
_For any_ blog post rendered as a card, the output should include the title, excerpt, author, and publication date
**Validates: Requirements 3.2, 4.2**

Property 9: Blog post navigation links correct
_For any_ blog post card, the link href should match the pattern `/blog/{uid}` where uid is the post's unique identifier
**Validates: Requirements 3.3, 4.3**

Property 10: All published posts displayed on listing page
_For any_ set of published blog posts, the blog listing page should display all of them
**Validates: Requirements 3.1**

### Testimonial System Properties

Property 11: All testimonials displayed on homepage
_For any_ set of published testimonials, the homepage should display all of them
**Validates: Requirements 6.1**

Property 12: Testimonial card contains required fields
_For any_ testimonial rendered on the homepage, the output should include the quote, author name, author title, and author company
**Validates: Requirements 6.2**

Property 13: Testimonial images conditionally rendered
_For any_ testimonial with an author image, the rendered output should include an img element; for testimonials without an image, no img element should be present
**Validates: Requirements 6.3**

### Case Study System Properties

Property 14: All case studies displayed on listing page
_For any_ set of published case studies, the case studies listing page should display all of them
**Validates: Requirements 8.1**

Property 15: Case study card contains required fields
_For any_ case study rendered as a card, the output should include the featured image, title, client name, and summary
**Validates: Requirements 8.2**

Property 16: Case study navigation links correct
_For any_ case study card, the link href should match the pattern `/case-studies/{uid}` where uid is the case study's unique identifier
**Validates: Requirements 8.3**

Property 17: Blog post detail page contains all fields
_For any_ blog post detail page, the rendered output should include the title, author, publication date, featured image, and complete content
**Validates: Requirements 9.1, 9.2**

Property 18: Case study detail page contains all fields
_For any_ case study detail page, the rendered output should include the title, client name, industry, challenge, solution, results, featured image, and complete content
**Validates: Requirements 10.1, 10.2**

## Error Handling

### Navigation Drawer

- **Missing Navigation Data**: If navigation data is unavailable, display an empty drawer with just the close button
- **Animation Failures**: If CSS transitions are not supported, drawer should still open/close instantly without animation

### Blog System

- **Missing Blog Posts**: Display empty state message on blog listing page
- **Invalid Blog Post URL**: Return 404 error page using SvelteKit's error handling
- **Unpublished Posts**: Treat as 404 error, do not expose unpublished content
- **Missing Featured Image**: Render blog card without image or use placeholder
- **Malformed Rich Text**: Gracefully render what's parseable, skip malformed sections
- **Query Failures**: Display error message to user, log error for debugging

### Testimonials System

- **No Testimonials**: Hide testimonials section entirely on homepage
- **Missing Author Image**: Render testimonial without image
- **Query Failures**: Log error but don't break homepage, hide testimonials section

### Case Studies System

- **Missing Case Studies**: Display "No case studies available" message on listing page
- **Invalid Case Study URL**: Return 404 error page
- **Unpublished Case Studies**: Treat as 404 error
- **Missing Featured Image**: Use placeholder or render without image
- **Query Failures**: Display error message to user

## Testing Strategy

### Unit Testing

We will use **Vitest** as the testing framework, which is already configured in most SvelteKit projects and works well with Svelte components.

**Unit Test Coverage**:

1. **Component Rendering Tests**:

   - Test that NavigationDrawer renders with correct props
   - Test that BlogCard renders all fields correctly
   - Test that TestimonialCard renders quote and author info
   - Test that CaseStudyCard renders all required fields

2. **Data Fetching Tests**:

   - Test that blog post queries return expected data structure
   - Test that testimonial queries return all published items
   - Test that case study queries return expected data

3. **Edge Cases**:

   - Test blog listing with 0 posts (empty state)
   - Test homepage with fewer than 4 posts
   - Test testimonials section with 0 testimonials (should hide)
   - Test case studies with missing images
   - Test invalid URLs return 404

4. **Integration Tests**:
   - Test that clicking drawer button opens drawer
   - Test that clicking backdrop closes drawer
   - Test that blog card links navigate correctly

### Property-Based Testing

We will use **fast-check** for property-based testing in TypeScript/JavaScript.

**Configuration**:

- Each property test should run a minimum of 100 iterations
- Each test must include a comment tag referencing the design document property

**Property Test Coverage**:

1. **Property 2: All navigation links are rendered**

   - Generate random navigation link arrays
   - Verify all links appear in rendered output

2. **Property 4: Blog posts ordered by date descending**

   - Generate random arrays of blog posts with different dates
   - Verify query returns them in descending date order

3. **Property 5: Homepage shows latest 4 posts**

   - Generate random arrays of blog posts (0-10 posts)
   - Verify homepage shows exactly min(4, total) posts
   - Verify they are the most recent ones

4. **Property 6: Rich text formatting preserved**

   - Generate random rich text with various formatting
   - Verify rendered HTML contains expected elements

5. **Property 8: Blog card contains required fields**

   - Generate random blog post data
   - Verify rendered card includes title, excerpt, author, date

6. **Property 9: Blog post navigation links correct**

   - Generate random blog posts with different UIDs
   - Verify href matches `/blog/{uid}` pattern

7. **Property 12: Testimonial card contains required fields**

   - Generate random testimonial data
   - Verify rendered output includes all required fields

8. **Property 15: Case study card contains required fields**
   - Generate random case study data
   - Verify rendered card includes all required fields

**Test Tagging Format**:

```javascript
// Feature: marketing-website-enhancement, Property 4: Blog posts ordered by date descending
test('blog posts are ordered by publication date descending', () => {
	// test implementation
});
```

### Testing Approach

1. **Implementation-First Development**: Implement features before writing tests
2. **Complementary Testing**: Use both unit tests for specific examples and property tests for universal behaviors
3. **Edge Case Handling**: Unit tests cover edge cases identified in prework (empty states, missing images, invalid URLs)
4. **Component Testing**: Use Svelte Testing Library for component tests
5. **Mock Data**: Use Prismic mock data for testing without live API calls

## Implementation Notes

### Prismic Custom Type Creation

Custom types must be created in Prismic CMS before implementation:

1. Create `blog_post` custom type with all specified fields
2. Create `testimonial` custom type with all specified fields
3. Create `case_study` custom type with all specified fields
4. Update route resolver in `src/lib/prismicio.ts` to include new routes

### SvelteKit Routing

New routes to be created:

- `/blog` - Blog listing page
- `/blog/[uid]` - Individual blog post page
- `/case-studies` - Case studies listing page
- `/case-studies/[uid]` - Individual case study page

### State Management

- Navigation drawer state managed in root layout component
- No global state management library needed
- Use Svelte's reactive state for component-level state

### Styling

- Use existing Tailwind CSS configuration
- Maintain consistent design with existing components
- Ensure responsive design for all new components
- Use Tailwind's transition utilities for drawer animations

### Performance Considerations

- Implement image optimization using Prismic's image API
- Use SvelteKit's prerendering for static pages where possible
- Lazy load images on blog and case study listing pages
- Consider pagination for blog listing if post count grows large

### Accessibility

- Ensure drawer has proper ARIA labels and keyboard navigation
- Use semantic HTML for all components
- Ensure proper heading hierarchy
- Add alt text to all images
- Ensure sufficient color contrast for text

## Dependencies

No new dependencies required. The project already includes:

- `@prismicio/client` - Prismic API client
- `@prismicio/svelte` - Svelte components for Prismic
- `@sveltejs/kit` - SvelteKit framework
- `tailwindcss` - Styling
- `vitest` (to be added if not present) - Testing framework
- `fast-check` (to be added) - Property-based testing library

## Migration and Deployment

### Content Migration

1. Create custom types in Prismic CMS
2. Content managers can begin adding blog posts, testimonials, and case studies
3. No data migration needed as this is new functionality

### Deployment Steps

1. Deploy custom type definitions to Prismic
2. Deploy code changes to production
3. Verify all routes are accessible
4. Test content creation in Prismic
5. Monitor for errors in production

### Rollback Plan

If issues arise:

1. Remove new routes from deployment
2. Revert to previous navigation component
3. Custom types in Prismic can remain (no impact if not used)
