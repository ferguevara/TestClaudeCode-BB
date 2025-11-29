# Brand Builder Research Programme

A digital platform for Irish food and drink companies to submit and manage brand research applications through Bord Bia.

## Overview

The Brand Builder Research Programme enables users to:
- Create and manage multiple research configurations (brand + market + category combinations)
- Define custom research questions
- Select product categories and consumption occasions
- Track submission status with integrated Bord Bia feedback
- Manage deliverables and optional add-ons

## Features

### Implemented Features

1. **Home Page (FR-1)** - Programme overview, getting started guide, key dates, and recent activity
2. **Projects Screen (FR-2)** - View all campaigns with active and past campaign details
3. **Brand Selection / Campaign Management (FR-3)** - Manage brands and configurations on a single screen
4. **Configuration Overview & Deliverables (FR-4)** - Review configuration and select optional add-ons
5. **Questions Step (FR-5)** - Add and manage custom research questions with inline feedback
6. **Category Selection (FR-6)** - Select one product category from organized groups
7. **Occasions Selection (FR-7)** - Select multiple consumption occasions
8. **Submit & Review (FR-8)** - Review all selections before submission
9. **Submission Success (FR-9)** - Confirmation page with next steps timeline
10. **Feedback System (FR-10)** - Visual feedback indicators at all navigation levels

## Technology Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **State Management**: React hooks and context
- **Data**: Mock JSON data (ready for API integration)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Development

The application will be available at `http://localhost:3000`

## Project Structure

```
/app                    # Next.js app directory
  /campaigns           # Campaign management pages
  /configurations      # Configuration workflow pages
  /projects           # Projects overview page
  /settings           # Settings page
/components
  /config             # Configuration-specific components
  /layout             # Layout components (Header, Navigation)
  /ui                 # Reusable UI components (Button, Card, Badge, etc.)
/lib
  mockData.ts         # Mock data for development
/types
  index.ts            # TypeScript type definitions
```

## Key Concepts

### Configuration Structure
- One Configuration = One Brand + One Market + One Category
- Each configuration has a 5-step workflow:
  1. Overview (deliverables & add-ons)
  2. Questions
  3. Category
  4. Occasions
  5. Submit & Review

### Deliverables
- **Base Package** (included): Brand Dashboard, Bi-annual updates, Summary report, Infographic, Category insights
- **Optional Add-ons**: One-to-One Debrief (€500), PowerPoint Report (€750)

### Configuration States
- `not_started` - No progress made
- `in_progress` - Partially completed
- `submitted` - Submitted to Bord Bia
- `revisions_requested` - Feedback received, changes needed
- `approved` - Final approved state

## Design System

### Colors
- **Primary**: #009B77 (Bord Bia Teal)
- **Status Colors**:
  - Success: #009B77
  - Warning: #ffa500
  - Alert: #ff9800
  - Neutral: #999

### Market Badges
- Ireland: Green (#009B77)
- United Kingdom: Blue (#0066cc)

### Typography
- Font Family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif
- H1: 2rem (32px), font-weight: 700
- H2: 1.5rem (24px), font-weight: 600
- H3: 1.25rem (20px), font-weight: 600

## Mock Data

The application uses mock data for development located in `/lib/mockData.ts`:
- 3 campaigns (2025 active, 2024-2023 completed)
- 3 brands (Clonakilty products)
- 6 configurations across different markets and categories
- Sample questions with feedback
- Add-ons, deliverables, categories, and occasions

## Feedback System

The feedback system provides visual indicators at all levels:
- **Projects Level**: Orange border on campaign cards
- **Campaign Level**: Orange border on brand cards with feedback badge
- **Configuration Level**: Orange border, warning icon, "Revisions Requested" status
- **Questions Level**: Alert banner + inline feedback on specific questions

## Future Enhancements

- API integration for real data persistence
- User authentication and authorization
- Database integration (PostgreSQL)
- Email notifications
- File uploads for brand assets
- Analytics dashboard
- Export functionality for reports
- Admin panel for Bord Bia staff

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

## License

Copyright © 2025 Bord Bia. All rights reserved.
