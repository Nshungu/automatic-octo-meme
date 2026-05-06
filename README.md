# Kigali Tech Store

A full-featured e-commerce Single Page Application (SPA) built with Vue 3, featuring product browsing, shopping cart, wishlist, user authentication, and Stripe payment integration. Designed for the Kigali, Rwanda market with a Rwanda flag-inspired color theme.

## Features

- **Product Catalog**: Dynamic product listings from FakeStoreAPI with category filtering and sorting
- **Shopping Cart**: Add/remove items, quantity adjustment, automatic tax and shipping calculations
- **Wishlist**: Save favorite products for later
- **User Authentication**: Login/Register with mock JWT authentication
- **Checkout**: Secure payment processing with Stripe (test mode)
- **User Profile**: Order history and account settings
- **Responsive Design**: Mobile-first UI with Tailwind CSS
- **Accessibility**: ARIA labels, keyboard navigation, loading states
- **Performance**: Lazy-loaded routes, image optimization

## Tech Stack

- **Frontend**: Vue 3 (Composition API)
- **Build Tool**: Vite
- **State Management**: Pinia
- **Routing**: Vue Router 4
- **HTTP Client**: Axios
- **Payment**: Stripe.js
- **Styling**: Tailwind CSS
- **API**: FakeStoreAPI (https://fakestoreapi.com)

## Rwanda Flag Color Theme

The app uses colors inspired by the Rwanda flag:
- **Blue**: `#00A3E0` - Primary color, header
- **Yellow**: `#FFD100` - Accent color, highlights
- **Green**: `#00A651` - Success states, prices
- **Dark**: `#1a1a1a` - Footer, dark backgrounds
- **Light**: `#f5f5f5` - Backgrounds

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Kigaliitechstoree/front
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
Create a `.env` file in the root directory:
```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
VITE_STRIPE_SECRET_KEY=sk_test_your_secret_key_here
```

**Note**: For this project, the Stripe keys are provided in the code for demonstration purposes. In production, never commit secret keys to your repository.

4. Run the development server:
```bash
npm run dev
```

5. Build for production:
```bash
npm run build
```

6. Preview production build:
```bash
npm run preview
```

## Project Structure

```
front/
├── src/
│   ├── assets/
│   │   └── main.css          # Global styles and Tailwind imports
│   ├── components/
│   │   ├── Footer.vue        # Footer component
│   │   ├── Header.vue        # Navigation header
│   │   ├── LoadingSpinner.vue # Loading indicator
│   │   ├── ProductCard.vue   # Product card component
│   │   └── Toast.vue         # Toast notifications
│   ├── composables/
│   │   └── useApi.js         # Axios instance with interceptors
│   ├── router/
│   │   └── index.js          # Vue Router configuration
│   ├── stores/
│   │   ├── auth.js           # Authentication state
│   │   ├── cart.js           # Shopping cart state
│   │   ├── products.js       # Products and categories
│   │   ├── toast.js          # Toast notifications
│   │   └── wishlist.js       # Wishlist state
│   ├── views/
│   │   ├── Cart.vue          # Shopping cart page
│   │   ├── Checkout.vue      # Checkout with Stripe
│   │   ├── Home.vue          # Landing page
│   │   ├── Login.vue         # Login form
│   │   ├── NotFound.vue      # 404 page
│   │   ├── OrderSuccess.vue  # Order confirmation
│   │   ├── ProductDetail.vue # Product details
│   │   ├── ProductsLayout.vue # Products layout wrapper
│   │   ├── ProductsList.vue  # Product listing with filters
│   │   ├── ProfileLayout.vue # Profile layout wrapper
│   │   ├── ProfileOrders.vue # Order history
│   │   ├── ProfileSettings.vue # Account settings
│   │   ├── Register.vue      # Registration form
│   │   └── Wishlist.vue      # Wishlist page
│   ├── App.vue               # Root component
│   └── main.js               # Application entry point
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## API Integration

### FakeStoreAPI Endpoints Used

- `GET /products` - Fetch all products
- `GET /products/{id}` - Fetch single product
- `GET /products/categories` - Fetch categories
- `GET /products/category/{category}` - Filter by category
- `POST /auth/login` - User authentication
- `POST /users` - User registration

### State Persistence

- **Cart**: Persisted to localStorage
- **Wishlist**: Persisted to localStorage
- **Auth**: Token and user data in localStorage
- **Orders**: Mock order history in localStorage

## Payment Integration

The app uses Stripe in test mode. To enable real payments:

1. Replace the test keys in `src/views/Checkout.vue` with your Stripe keys
2. Implement a backend endpoint to create PaymentIntents
3. Update the checkout flow to use your backend

**Current Implementation**: The checkout uses a mock PaymentIntent ID for demonstration. In production, you need a backend server to handle Stripe payments securely.

## Routes

| Route | Component | Auth Required |
|-------|-----------|---------------|
| `/` | Home | No |
| `/products` | Products List | No |
| `/products/:id` | Product Detail | No |
| `/cart` | Cart | No |
| `/wishlist` | Wishlist | No |
| `/checkout` | Checkout | Yes |
| `/profile/orders` | Order History | Yes |
| `/profile/settings` | Account Settings | Yes |
| `/login` | Login | No |
| `/register` | Register | No |
| `/order-success` | Order Confirmation | Yes |

## Deployment

### Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Add redirect rules for SPA routing in `netlify.toml`:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Vercel

1. Connect your GitHub repository
2. Vercel will automatically detect Vite
3. Deploy with default settings

## Accessibility Features

- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Loading indicators for async operations
- Error messages with toast notifications
- Focus management in forms

## Performance Optimizations

- Lazy-loaded route components
- Image lazy loading with `loading="lazy"`
- Virtual scrolling ready for large product lists
- Optimized bundle size with Vite

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Adding New Features

1. Create components in `src/components/`
2. Create views in `src/views/`
3. Add routes in `src/router/index.js`
4. Add state in `src/stores/` if needed

### Testing

The project structure is ready for testing. Consider adding:
- Vitest for unit tests
- Playwright for E2E tests

## License

This project is for educational purposes.

## Credits

- Products data from [FakeStoreAPI](https://fakestoreapi.com)
- Icons from inline SVG
- Flag colors inspired by Rwanda national flag

## Support

For issues or questions, please open an issue in the repository or contact support@kigalitechstore.rw
