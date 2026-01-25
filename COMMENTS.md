# Project Comments - iwoca Frontend Interview Test

## What I Have Done

### Core Implementation

1. **Pagination with Load More Button**
   - Implemented pagination using the `/api/applications` endpoint with `_page` and `_limit` query parameters
   - Each "Load more" click fetches 5 new applications and appends them to the existing list
   - The button is hidden when there are no more applications to load (when returned data length < 5)

2. **Custom Hook: `useApplications`**
   - Created a reusable custom hook to manage application data fetching logic
   - Handles state management for applications, pagination, loading states, and errors
   - Provides `handleLoadMore` function for pagination
   - Includes retry functionality for error recovery

3. **Loading States & User Feedback**
   - **Initial Loading**: Shows 5 shimmer placeholders when the page first loads
   - **Subsequent Loading**: Shows 5 shimmer placeholders below existing applications when loading more
   - **Loading Shimmer**: Created `ApplicationShimmer` component that matches the layout of actual application cards
   - Prevents multiple simultaneous requests by disabling the button during loading

4. **Error Handling**
   - Comprehensive error handling with try-catch blocks
   - User-friendly error messages displayed in the UI
   - "Retry" button to attempt re-fetching data after errors
   - Console logging for debugging purposes

5. **Utility Functions**
   - `formatCurrency`: Formats loan amounts as GBP with proper thousand separators (£1,000)
   - `formatDate`: Formats dates in DD-MM-YYYY format for consistent UK date display

6. **Testing**
   - Maintained existing test structure with tests for:
     - App component
     - Applications component
     - Header component
     - SingleApplication component
     - useApplications hook
     - ApplicationShimmer component

## Assumptions Made

1. **Pagination Logic**: Assumed that when the API returns fewer than 5 applications, we've reached the end of the list
2. **Data Structure**: Assumed the API response is a JSON array of application objects with fields: `id`, `company`, `first_name`, `last_name`, `email`, `loan_amount`, `date_created`, `expiry_date`
3. **UK Locale**: Used UK currency (£) and date format (DD-MM-YYYY)
4. **Desktop First**: Focused primarily on desktop layout as mentioned in the task requirements
5. **Error Handling**: Assumed network errors should allow users to retry without losing their place
6. **Initial Page**: Started pagination at page 1 and increment from there

## What More We Could Have Done

### Feature Enhancements

1. **Infinite Scroll**
   - Alternative to "Load more" button using Intersection Observer API
   - Automatically load more applications as user scrolls near the bottom

2. **Filtering & Sorting**
   - Add filters for loan amount ranges, application dates, etc.
   - Sort by company name, date, loan amount
   - Search functionality by company name or applicant name

3. **Application Details View**
   - Click on an application to see full details in a modal or separate page
   - Add more application fields (status, notes, documents, etc.)

4. **Skeleton Screens Improvements**
   - Animate shimmer effect with CSS animations for better visual feedback
   - Match shimmer widths to approximate actual content lengths

