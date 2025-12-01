# Implementation Plan

- [x] 1. Create Prismic custom types and update route configuration

  - Create blog_post custom type JSON definition with all required fields (title, excerpt, author, publication_date, featured_image, category, content, SEO fields)
  - Create testimonial custom type JSON definition with all required fields (quote, author_name, author_title, author_company, author_image, display_order)
  - Create case_study custom type JSON definition with all required fields (title, client_name, industry, featured_image, summary, challenge, solution, results, content, SEO fields)
  - Update src/lib/prismicio.ts route resolver to include blog_post and case_study routes
  - _Requirements: 2.1, 5.1, 7.1_

- [x] 2. Implement Navigation Drawer component

  - Create NavigationDrawer.svelte component with props for navigation data, settings, isOpen state, and onClose handler
  - Implement slide-in animation from left with CSS transitions
  - Add semi-transparent backdrop overlay that closes drawer on click
  - Add close button with click handler
  - Render all navigation links in vertical list
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_

- [x] 2.1 Write property test for navigation drawer

  - **Property 2: All navigation links are rendered**
  - **Validates: Requirements 1.2**

- [x] 3. Update Header component to use Navigation Drawer

  - Modify Header.svelte to include menu button
  - Add state management for drawer open/close
  - Integrate NavigationDrawer component
  - Remove or hide horizontal navigation on mobile
  - _Requirements: 1.1, 1.3_

- [x] 3.1 Write unit tests for Header with drawer integration

  - Test menu button click opens drawer
  - Test drawer close functionality
  - _Requirements: 1.1, 1.3_

- [x] 4. Create Blog components

  - Create BlogCard.svelte component with props for post data and variant
  - Implement featured image display with fallback handling
  - Display title, excerpt, author, and publication date
  - Add click navigation to blog post detail page
  - Create BlogPostList.svelte component for grid layout of blog cards
  - _Requirements: 3.2, 4.2_

- [x] 4.1 Write property test for blog card rendering

  - **Property 8: Blog card contains required fields**
  - **Validates: Requirements 3.2, 4.2**

- [x] 4.2 Write property test for blog card navigation

  - **Property 9: Blog post navigation links correct**
  - **Validates: Requirements 3.3, 4.3**

- [x] 5. Create blog listing page

  - Create src/routes/blog/+page.server.ts to fetch all published blog posts from Prismic
  - Implement query with ordering by publication_date descending
  - Create src/routes/blog/+page.svelte to display blog posts using BlogPostList component
  - Handle empty state when no posts exist
  - _Requirements: 3.1, 2.3_

- [x] 5.1 Write property test for blog post ordering

  - **Property 4: Blog posts ordered by date descending**
  - **Validates: Requirements 2.3**

- [x] 5.2 Write property test for all posts displayed

  - **Property 10: All published posts displayed on listing page**
  - **Validates: Requirements 3.1**

- [x] 5.3 Write unit test for empty blog state

  - Test blog page with 0 posts displays appropriate message
  - _Requirements: 3.1_

- [x] 6. Create individual blog post page

  - Create src/routes/blog/[uid]/+page.server.ts to fetch single blog post by UID
  - Handle 404 errors for invalid or unpublished posts
  - Create src/routes/blog/[uid]/+page.svelte to display full blog post
  - Render title, author, publication date, featured image, and rich text content
  - Use existing PrismicRichText component for content rendering
  - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_

- [x] 6.1 Write property test for blog post detail rendering

  - **Property 17: Blog post detail page contains all fields**
  - **Validates: Requirements 9.1, 9.2**

- [x] 6.2 Write property test for rich text formatting

  - **Property 6: Rich text formatting preserved**
  - **Validates: Requirements 2.4, 9.3**

- [x] 6.3 Write unit test for invalid blog post URL

  - Test that invalid UID returns 404 error
  - _Requirements: 9.4, 9.5_

- [x] 7. Add blog posts to homepage

  - Update src/routes/+page.server.ts to fetch 4 most recent blog posts
  - Modify src/routes/+page.svelte to display blog posts section
  - Use BlogPostList component with showAll=false to limit to 4 posts
  - Handle case where fewer than 4 posts exist
  - _Requirements: 4.1, 4.2, 4.3, 4.4_

- [x] 7.1 Write property test for homepage blog posts

  - **Property 5: Homepage shows latest 4 posts**
  - **Validates: Requirements 4.1**

- [x] 7.2 Write unit test for homepage with fewer than 4 posts

  - Test with 0, 1, 2, 3 posts
  - _Requirements: 4.4_

- [x] 8. Checkpoint - Ensure all tests pass

  - Ensure all tests pass, ask the user if questions arise.

- [x] 9. Create Testimonial components

  - Create TestimonialCard.svelte component with props for testimonial data
  - Display quote, author name, author title, and author company
  - Handle optional author image with fallback
  - Create TestimonialsSection.svelte component for grid/carousel layout
  - Implement conditional rendering to hide section when no testimonials exist
  - _Requirements: 6.2, 6.3, 6.5_

- [x] 9.1 Write property test for testimonial card rendering

  - **Property 12: Testimonial card contains required fields**
  - **Validates: Requirements 6.2**

- [x] 9.2 Write property test for testimonial image conditional rendering

  - **Property 13: Testimonial images conditionally rendered**
  - **Validates: Requirements 6.3**

- [x] 10. Add testimonials to homepage

  - Update src/routes/+page.server.ts to fetch all published testimonials
  - Modify src/routes/+page.svelte to display testimonials section
  - Use TestimonialsSection component
  - Ensure section is hidden when no testimonials exist
  - _Requirements: 6.1, 6.4, 6.5_

- [x] 10.1 Write property test for all testimonials displayed

  - **Property 11: All testimonials displayed on homepage**
  - **Validates: Requirements 6.1**

- [x] 10.2 Write unit test for homepage with no testimonials

  - Test that testimonials section is hidden when empty
  - _Requirements: 6.5_

- [x] 11. Create Case Study components

  - Create CaseStudyCard.svelte component with props for case study data
  - Display featured image, title, client name, and summary
  - Add industry tag display
  - Implement click navigation to case study detail page
  - _Requirements: 8.2_

- [x] 11.1 Write property test for case study card rendering

  - **Property 15: Case study card contains required fields**
  - **Validates: Requirements 8.2**

- [x] 11.2 Write property test for case study navigation

  - **Property 16: Case study navigation links correct**
  - **Validates: Requirements 8.3**

- [x] 12. Create case studies listing page

  - Create src/routes/case-studies/+page.server.ts to fetch all published case studies
  - Create src/routes/case-studies/+page.svelte to display case studies in grid layout
  - Handle empty state with appropriate message
  - _Requirements: 8.1, 8.5_

- [x] 12.1 Write property test for all case studies displayed

  - **Property 14: All case studies displayed on listing page**
  - **Validates: Requirements 8.1**

- [x] 12.2 Write unit test for empty case studies state

  - Test page with 0 case studies displays message
  - _Requirements: 8.5_

- [x] 13. Create individual case study page

  - Create src/routes/case-studies/[uid]/+page.server.ts to fetch single case study by UID
  - Handle 404 errors for invalid or unpublished case studies
  - Create src/routes/case-studies/[uid]/+page.svelte to display full case study
  - Render title, client name, industry, challenge, solution, results, featured image, and content
  - Use PrismicRichText component for rich text sections
  - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5_

- [x] 13.1 Write property test for case study detail rendering

  - **Property 18: Case study detail page contains all fields**
  - **Validates: Requirements 10.1, 10.2**

- [x] 13.2 Write property test for case study rich text formatting

  - **Property 6: Rich text formatting preserved**
  - **Validates: Requirements 7.4, 10.3**

- [x] 13.3 Write unit test for invalid case study URL

  - Test that invalid UID returns 404 error
  - _Requirements: 10.4, 10.5_

- [x] 14. Update navigation links

  - Add "Blog" link to navigation custom type in Prismic
  - Add "Case Studies" link to navigation custom type in Prismic
  - Verify links appear in navigation drawer
  - _Requirements: 1.2_

- [x] 15. Add property-based testing infrastructure

  - Install fast-check package for property-based testing
  - Create test utilities for generating random blog posts, testimonials, and case studies
  - Set up test configuration to run minimum 100 iterations per property test
  - _Requirements: All property tests_

- [x] 15.1 Write property test for published content queryability

  - **Property 3: Published content is queryable**
  - **Validates: Requirements 2.2, 5.2, 7.2**

- [x] 15.2 Write property test for image metadata

  - **Property 7: Image metadata present**
  - **Validates: Requirements 2.5, 5.4, 7.5**

- [x] 16. Final Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
  - Verify all routes are accessible
  - Test responsive design on mobile and desktop
  - Verify navigation drawer works correctly
  - Test all content types display correctly
