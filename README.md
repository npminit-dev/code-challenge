# User Directory Challenge

## Features Implemented

### Required
- Reusable `<UserCard />` component with `compact` and `full` layout variants
- Users page fetching data from JSONPlaceholder API
- Client-side filtering by user name
- Unit tests for component rendering and filter functionality

### Bonus
- Custom `useUsers()` hook for data fetching logic
- TypeScript with strict typing throughout
- Clean component architecture with barrel exports
- Responsive grid layout

## Design Decisions

### Layout Variants Approach

The challenge requirements stated "Must support two layouts: compact and full" and "Must be responsive". This could be interpreted as:
1. A prop-controlled layout selection, or
2. Automatic layout switching based on screen size

I chose the **prop-controlled approach** (`layout?: 'compact' | 'full'`) because:
- The phrase "reusable component with two variants" suggests explicit control
- It maximizes component flexibility - parent components decide which layout to use
- Both layouts are already responsive and work well on all screen sizes
- It simplifies testing - each variant can be tested independently
- It avoids the complexity of media query hooks for a 60-minute challenge

The component defaults to `full` layout when no prop is provided.

### File Structure
```
src/
├── components/UserCard/
│   ├── UserCard.tsx
│   ├── UserCard.test.tsx
│   └── index.ts
├── hooks/useUsers.ts
├── pages/Users.tsx
├── types/user.ts
└── App.tsx
```

## Running the Project
```bash
npm install
npm run dev
npm test
```

## Tech Stack
- React 19 + TypeScript
- Vite
- Vitest + React Testing Library
- Vanilla CSS

## AI Usage Disclosure

Used Claude Web (Anthropic) for:
- Project structure and architecture suggestions
- TypeScript type definitions and interfaces
- Vitest + React Testing Library configuration
- CSS responsive patterns and best practices

All generated code was reviewed, understood, and adapted to meet the specific requirements of this challenge.