# Basketball Coaching Dashboard

A web-based analytics dashboard designed to help coaches visualize and interpret game data more effectively. The app includes interactive visualizations, customizable filters, and an intuitive interface optimized for quick insights during game preparation or review.

## Live Demo
https://willowy-shortbread-7b14ed.netlify.app/

![Demo](src/assets/demo.gif)
---

## Tech Stack

- **React** – component-based UI library for building interactive views  
- **Vite** – fast, modern bundler and dev server  
- **Tailwind CSS** – utility-first CSS for highly customizable UI styling  

### Tooling
- **ESLint & Prettier** – code quality and formatting  
- **PostCSS & Autoprefixer** – CSS transformations and cross-browser support  

---

## Technical Decisions

### **React**
I chose React because it provides a scalable component architecture and efficient state updates—ideal for interactive data visualizations. React strikes a balance between flexibility and developer experience, offering:

- Fast virtual DOM rendering  
- Wide ecosystem support  
- A predictable state management model  

Heavier frameworks like Angular or SSR tools like Next.js would have introduced unnecessary complexity since this app does not require routing, server-side rendering, or backend logic.

### **Vite**
Vite offers near-instant dev server startup and extremely fast HMR, making the development cycle far smoother compared to Create React App or Webpack. Its zero-config setup allowed me to focus on building features rather than tooling.

### **Tailwind CSS**
Tailwind was selected for its flexibility and speed. It enables building fully custom UIs without the constraints of component-heavy frameworks like Bootstrap, while keeping styles consistent and maintainable.

### **Tradeoffs**
- Client-side rendering means no automatic SEO benefits  
- Large datasets may require offloading some future logic to a server  
- All computation happens in the browser, which is fine for this project but may require optimization as the dashboard expands  

---

## Data Handling

The application works with structured basketball play-by-play data. A few specific challenges included:

- **Missing fields:** Some entries had null or incomplete values, requiring defensive conditional checks to prevent rendering errors.
- **Coordinate transformations:** Shot locations were provided as normalized values (0–100). Custom transformations were implemented to map these coordinates onto a half-court SVG diagram accurately.

---

## Features

### **Interactive Shot Visualization**
- Displays shots on a half-court diagram  
- Hovering reveals player, shot result, and game context  
- Supports filtering between teams or viewing all shots  

### **Coach-Focused Insights**
The dashboard is built with coaches in mind—providing at-a-glance visual context to help with strategy, tendencies, and post-game breakdowns.

## How to Run This App

1. **Install dependencies**
   ```sh
   npm install
   ```

2. **Start the development server**
   ```sh
   npm run dev
   ```
   The app will be available at [http://localhost:5173](http://localhost:5173) (or the port shown in your terminal).




