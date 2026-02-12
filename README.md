# E-Commerce Product Showcase

A professional, production-ready e-commerce application built with React featuring product browsing, shopping cart, filtering, search, and sorting capabilities.

![React](https://img.shields.io/badge/React-18.2-blue)
![Vite](https://img.shields.io/badge/Vite-5.0-purple)
![Playwright](https://img.shields.io/badge/Playwright-1.40-green)
![Tests](https://img.shields.io/badge/Tests-11%2F13%20Passing-success)

[🚀 Live Demo](https://ecommerce-product-showcase-react.netlify.app)

## 📸 Screenshots

> **Note**: Add your application screenshots here to visualize the features!

<!-- 
Recommended screenshots:
1. Homepage with product grid
2. Shopping cart sidebar with items
3. Search and filter functionality
4. Mobile responsive view

Example format:
### Homepage
![Homepage](screenshots/homepage.png)

### Shopping Cart
![Shopping Cart](screenshots/cart.png)

### Mobile View
![Mobile Responsive](screenshots/mobile.png)
-->

**To add screenshots:**
1. Run the app: `npm run dev`
2. Open http://localhost:3000
3. Take screenshots using Snipping Tool / Snip & Sketch
4. Save to `screenshots/` folder
5. Update this README with the image paths

### Homepage
![Homepage](screenshots/homepage.png)

### Shopping Cart
![Shopping Cart](screenshots/cart.png)

### Search Results
![Search Results](screenshots/search.png)

### Category Filter
![Category Filter](screenshots/filter.png)

### Mobile View
![Mobile View](screenshots/mobile.png)

## ✨ Features

### Product Showcase
- 15 curated products across 3 categories (Electronics, Clothing, Books)
- High-quality product images from Unsplash
- Product details: name, price, description, rating with star display
- Responsive product grid layout

### Shopping Cart
- Add products to cart with animated feedback
- Adjust quantities (increase/decrease)
- Remove items from cart
- Real-time cart total calculation
- Persistent cart using localStorage
- Slide-in cart sidebar with smooth animations

### Product Discovery
- **Search**: Real-time search by product name or description
- **Filter**: Category filtering (All, Electronics, Clothing, Books)
- **Sort**: Price sorting (Low to High, High to Low)
- Dynamic product count display

### Design & UX
- Modern minimalist UI design
- Professional color scheme with gradient accents
- Smooth transitions and animations
- Mobile-first responsive design
- Hover effects and micro-interactions

## 🚀 Tech Stack

- **Frontend**: React 18 with Hooks (useState, useEffect, useContext, useMemo)
- **Build Tool**: Vite for fast development and optimized builds
- **State Management**: Context API for global cart state
- **Styling**: Vanilla CSS with CSS variables and design tokens
- **Testing**: Playwright + Cucumber for BDD automated testing
- **Deployment**: Netlify with auto-deploy configuration

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd e-Commerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   Application will open at `http://localhost:3000`

## 🛠️ Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run Cucumber tests (headless)
npm test

# Run Cucumber tests (headed mode for visual verification)
npm run test:headed
```

## 🧪 Testing

The application includes comprehensive BDD tests using Cucumber and Playwright:

### Test Coverage
- Product display and rendering
- Add to cart functionality
- Cart quantity management (increase/decrease)
- Remove items from cart
- Cart total calculations
- Category filtering
- Product search
- Price sorting (ascending/descending)
- LocalStorage persistence
- Responsive design
- Empty cart state

### Running Tests

```bash
# Run all cucumber tests
npm test

# Run tests with browser visible (headed mode)
npm run test:headed
```

Test results are generated as HTML reports in `reports/cucumber-report.html`.

## 📁 Project Structure

```
e-Commerce/
├── features/                      # Cucumber BDD tests
│   ├── ecommerce.feature         # Test scenarios
│   ├── step_definitions/         # Playwright step implementations
│   └── support/                  # Test hooks and utilities
├── public/                       # Static assets
├── src/
│   ├── components/               # React components
│   │   ├── Header.jsx           # App header with cart icon
│   │   ├── SearchBar.jsx        # Product search
│   │   ├── FilterSort.jsx       # Category filter & sort controls
│   │   ├── ProductCard.jsx      # Individual product display
│   │   ├── ProductGrid.jsx      # Product grid layout
│   │   ├── Cart.jsx             # Shopping cart sidebar
│   │   └── CartItem.jsx         # Cart item component
│   ├── context/
│   │   └── CartContext.jsx      # Global cart state management
│   ├── data/
│   │   └── products.js          # Product data
│   ├── App.jsx                  # Main application component
│   ├── App.css                  # App-specific styles
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global styles & design system
├── cucumber.config.js           # Cucumber configuration
├── playwright.config.js         # Playwright configuration
├── netlify.toml                 # Netlify deployment config
└── package.json                 # Dependencies and scripts
```

## 🎨 Design System

The application uses a consistent design system with:

- **Color Palette**: Primary blue (#2563eb), Secondary green (#10b981)
- **Typography**: System font stack for optimal performance
- **Spacing**: Consistent spacing scale (xs to 2xl)
- **Shadows**: Elevation system (sm to xl)
- **Animations**: Fade in, slide in, scale effects
- **Responsive Breakpoints**: Mobile (640px), Tablet (768px), Desktop (1024px+)

## 🚢 Deployment

### Netlify Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   ```bash
   # First time setup
   npm install -g netlify-cli
   netlify login
   netlify init

   # Deploy
   netlify deploy --prod
   ```

The `netlify.toml` configuration file is already set up with:
- Build command: `npm run build`
- Publish directory: `dist`
- SPA redirect rules

### Git Repository

Initialize and push to your Git repository:

```bash
git init
git add .
git commit -m "Initial commit: E-commerce product showcase"
git remote add origin <your-repo-url>
git push -u origin main
```

## 📋 Features in Detail

### Cart Persistence
The shopping cart automatically saves to localStorage whenever changes are made. When you return to the site, your cart will be exactly as you left it.

### Search Functionality
Search works across product names, descriptions, and categories. Results update in real-time as you type.

### Filtering & Sorting
- Filter by category to narrow down your selection
- Sort by price to find the best deals or premium options
- Combine filters and search for precise results

### Responsive Design
- **Mobile (< 640px)**: Single column product grid, full-width cart
- **Tablet (640px - 1024px)**: 2-column product grid
- **Desktop (> 1024px)**: 3-4 column product grid

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ using React and modern web technologies.

---

**Happy Shopping! 🛍️**
