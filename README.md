# Easy Qist Admin Panel

A responsive, modern admin dashboard for managing products, installment plans, shopping carts, customer queries, and branch locations for the Easy Qist platform.

## Features

- **Dashboard**: Overview with key metrics and sales charts
- **Products Management**: Add, edit, and delete products with pricing and categories
- **Installment Plans**: Manage 3, 6, and 12-month payment plan templates
- **Shopping Carts**: Monitor active shopping carts and mark as processed
- **Customer Queries**: Track and resolve customer inquiries
- **Branch Management**: Manage multiple branch locations with contact details
- **Settings**: Admin profile management and session control
- **Professional UI**: Clean, modern design with sidebar navigation
- **Responsive Layout**: Works seamlessly on desktop and tablet devices

## Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **Icons**: Lucide React
- **Language**: TypeScript

## Getting Started

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd qistpy-admin
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

The app will automatically redirect to `/dashboard`

### Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Project Structure

\`\`\`
qistpy-admin/
├── app/
│   ├── dashboard/          # Dashboard page
│   ├── products/           # Products management
│   ├── plans/              # Installment plans
│   ├── carts/              # Shopping carts
│   ├── queries/            # Customer queries
│   ├── branches/           # Branch management
│   ├── settings/           # Admin settings
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home redirect
│   └── globals.css         # Global styles
├── components/
│   ├── layout/
│   │   ├── sidebar.tsx     # Navigation sidebar
│   │   ├── navbar.tsx      # Top navigation
│   │   └── admin-layout.tsx # Main layout wrapper
│   └── ui/                 # shadcn/ui components
├── lib/
│   ├── dummy-data.ts       # Sample data
│   └── utils.ts            # Utility functions
└── public/                 # Static assets
\`\`\`

## Dummy Data

All pages come pre-populated with realistic sample data:

- **4 Products**: Laptop Pro, Headphones, Smart Watch, USB-C Cable
- **3 Payment Plans**: 3-month, 6-month, 12-month installment options
- **4 Active Carts**: Mix of guest and registered user carts
- **4 Customer Queries**: Various inquiries about products and policies
- **5 Branch Locations**: Across different city zones

Timestamps are formatted as: "Nov 8, 2025 — 05:45 PM"

## Features & Interactions

### Dashboard
- Summary cards with key metrics
- Line chart showing sales trends
- Bar chart showing category distribution
- Real-time update indicators with trend percentages

### Products Page
- Searchable products table
- Product images with categories
- Monthly installment amounts
- Add, Edit, and Delete actions
- Quick add button in header

### Plans Page
- Installment plan cards (3, 6, 12 months)
- Interest rate display
- Plan description and duration
- Quick edit/delete controls

### Carts Page
- User identification (guest or email)
- Product list per cart
- Total amount with selected plan
- Mark as processed and delete actions

### Queries Page
- Customer name and email
- Message preview (truncated)
- Product reference (if applicable)
- Mark as resolved and delete actions

### Branches Page
- Branch name and details
- Full address with icon
- Phone number
- Map link integration
- Add, Edit, Delete controls

### Settings Page
- Admin profile display
- Edit profile information
- Role display (read-only)
- Profile avatar with initials
- Logout functionality

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import the repository
4. Click Deploy

The app will be live in minutes with automatic deployments on every push.

### Deploy to Other Platforms

Works with any hosting that supports Next.js (Netlify, AWS Amplify, etc.)

## Customization

### Adding Backend Integration

Replace the dummy data with API calls in each page component. For example:

\`\`\`tsx
// Replace dummy data fetch with:
const [products, setProducts] = useState([])

useEffect(() => {
  fetch('/api/products')
    .then(res => res.json())
    .then(data => setProducts(data))
}, [])
\`\`\`

### Styling

- Theme colors are defined in `app/globals.css` using CSS variables
- Modify the color tokens to match your brand
- Tailwind CSS v4 is configured with a semantic design system

### Adding New Pages

1. Create a new folder in `app/` (e.g., `app/analytics/`)
2. Add a `page.tsx` file
3. Wrap content with `<AdminLayout>` for consistent styling
4. Add navigation link to `components/layout/sidebar.tsx`

## Component Usage

### AdminLayout
Wraps all admin pages with sidebar and navbar:
\`\`\`tsx
<AdminLayout>
  {/* Your page content */}
</AdminLayout>
\`\`\`

### Sidebar
Auto-highlights current page based on pathname. Add new links in `navItems` array.

### Charts
Charts use Recharts and automatically style based on CSS variables.

## Notes

- No authentication required in this version (UI-only)
- All data is stored in component state (not persistent)
- Images use placeholder images; replace with actual product images
- Ready for API integration - just replace dummy data fetches with real endpoints

## Future Enhancements

- Add real authentication system
- Connect to backend API
- Add data persistence to database
- Implement advanced filtering and sorting
- Add user role management
- Add export to CSV/Excel functionality
- Add dark/light mode toggle
- Add email notifications

## Support

For issues or questions, please open an issue or contact the development team.

---

**Version**: 1.0.0  
**Last Updated**: November 2025  
**Status**: UI Complete - Ready for Backend Integration
