# Comments

## Implementation notes

### Data fetching & pagination

- Replaced the hard-coded fixture with real API calls to `/api/applications`.
- Implemented pagination using `?_page` and `?_limit=5` as required.
- The "Load more" button fetches the next page and appends results to the existing list.
- Used the `Link` response header (`rel="next"`) to determine whether more pages exist and conditionally render the button.

### Architecture

- Extracted API logic into `src/api/applications.ts` to keep components focused on UI and make the fetch logic easier to test.
- Added a shared `Application` TypeScript type for stronger typing across components.
- Kept `SingleApplication` as a presentational component only.

### UX considerations

- Loading state shown during fetches.
- Button disabled while loading to prevent duplicate requests.
- Basic error message shown if requests fail.
- Added responsive layout for mobile screens.

### Testing

- Added Vitest + React Testing Library tests for:
  - API helper (`fetchApplications`)
  - Initial render
  - Pagination behaviour (append + hide button when no next page)
  - Error state
