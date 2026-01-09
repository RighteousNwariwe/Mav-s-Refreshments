# Mav's Refreshments - Project Summary

## Project Overview
**Mav's Refreshments** is a modern, responsive e-commerce website for a South African refreshment business based in Vanderbijlpark. The website showcases the company's bold summer drinks and provides customers with an intuitive ordering system through WhatsApp and email integration.

## Project Purpose
The website serves as a digital storefront for Mav's Refreshments, allowing customers to:
- Browse available drink products
- View customer testimonials through an image slideshow
- Add items to a shopping cart
- Place orders via WhatsApp or email
- Learn about the company and contact information

## Key Features

### 1. **Interactive Customer Slideshow**
- 7-image rotating slideshow showcasing customer experiences
- Auto-play functionality (changes every 5 seconds)
- Manual navigation with previous/next buttons
- Dot indicators for direct slide navigation
- Overlay text displaying company tagline: "Bold. Cold. Unforgettable."

### 2. **Product Catalog**
- Display of 3 featured drinks:
  - Tropical Splash
  - Berry Blast
  - Citrus Rush
- Product cards with images, names, and "Add to Cart" functionality
- Responsive grid layout that adapts to screen size

### 3. **Shopping Cart System**
- Add multiple items to cart
- Quantity management (increase/decrease)
- Remove items functionality
- Real-time cart count display in header
- Modal popup for cart viewing and management
- Displays product images and quantities

### 4. **Order Placement**
- **WhatsApp Integration**: Direct order placement via WhatsApp with formatted message
- **Email Integration**: Order placement via email client with pre-filled order details
- Both methods include complete order summary

### 5. **Responsive Design**
- Fully responsive across all device sizes:
  - Mobile devices (320px - 480px)
  - Tablets (481px - 768px)
  - Large tablets (769px - 1024px)
  - Desktop (1025px+)
- Touch-optimized for mobile devices
- Landscape orientation support
- Adaptive typography and spacing

## Technologies Used

### Frontend
- **HTML5**: Semantic markup structure
- **CSS3**: 
  - Advanced styling with gradients
  - CSS animations and transitions
  - Flexbox and Grid layouts
  - Media queries for responsive design
  - Custom keyframe animations
- **JavaScript (Vanilla)**: 
  - DOM manipulation
  - Event handling
  - Cart management logic
  - Slideshow functionality
  - Modal interactions

### External Resources
- **Google Fonts**:
  - Poppins (body text)
  - Montserrat (headings)
  - Nosifer (branding and headings)

## Design Elements

### Visual Design
- **Color Scheme**: Grey and white gradient background with orange accent colors (#ff6b35)
- **Typography**: Modern font combination with Nosifer for bold headings
- **Animations**: 
  - Floating bubbles background effect
  - Ice cube decorations
  - Smooth fade transitions
  - Hover effects on interactive elements

### UI Components
- Sticky header with logo and cart button
- Gradient-styled buttons
- Card-based product layout
- Modal cart interface
- Decorative elements (leaves, fruits, drink emojis)

## File Structure
```
Mav's Refreshments/
├── index.html          # Main HTML structure
├── styles.css          # All styling and responsive design
├── script.js           # JavaScript functionality
└── images/             # Image assets
    ├── Logo.jpeg
    ├── customers1-7.jpeg
    ├── drinks1-7.jpeg
    └── pic1-2.jpeg
```

## Functionality Breakdown

### JavaScript Functions
1. **Slideshow Management**:
   - `showSlide()`: Displays specific slide
   - `changeSlide()`: Navigate between slides
   - `currentSlide()`: Jump to specific slide
   - `autoPlaySlideshow()`: Automatic slide rotation

2. **Cart Management**:
   - `addToCart()`: Add items to cart
   - `updateCartCount()`: Update header cart badge
   - `renderCart()`: Display cart items
   - `changeQty()`: Modify item quantities
   - `removeItem()`: Remove items from cart

3. **Order Processing**:
   - `sendWhatsAppOrder()`: Generate WhatsApp order link
   - `sendEmailOrder()`: Generate email order link

4. **Modal Management**:
   - `openCart()`: Display cart modal
   - `closeCart()`: Hide cart modal

## Contact Information
- **Email**: righteouonyedi@gmail.com
- **Phone**: 081 275 7511
- **WhatsApp**: 27680022727
- **Location**: Vanderbijlpark, South Africa

## Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Responsive viewport meta tag included
- Touch event optimizations for mobile devices

## Performance Features
- Optimized image loading
- Smooth CSS animations
- Efficient DOM manipulation
- Lightweight vanilla JavaScript (no frameworks)
- Fast page load times

## Accessibility Features
- Semantic HTML structure
- Alt text for images
- Keyboard navigation support
- Touch-friendly button sizes (minimum 44px)
- Readable font sizes across devices

## Future Enhancement Possibilities
- Payment gateway integration
- User accounts and order history
- Product search and filtering
- Product detail pages
- Customer reviews section
- Social media integration
- Newsletter subscription

---

**Project Status**: Complete and Production-Ready
**Last Updated**: 2026
**Developer**: Custom-built for Mav's Refreshments
