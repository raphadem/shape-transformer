# Drag-and-Drop Shape Transformation Application

A responsive single-page React web application that divides the screen into four equal quadrants. Five shapes start in the Top-Left quadrant as circles. When any shape is dragged and dropped into a new quadrant, it dynamically transforms to match the destination quadrant's shape type:
- **Top Left:** Circle
- **Top Right:** Hexagon
- **Bottom Left:** Square
- **Bottom Right:** Triangle

## Tech Stack

1. **React (v19) + Vite:** React was chosen for clean declarative state management and highly componentised UI. Vite is utilized as the build tool for quick startup times, hot module reloading (HMR), and support for modern frontend tools.
2. **Vanilla CSS:** To achieve the required **simple, clean styling**, vanilla CSS was chosen. It structures the 2x2 layout using CSS grid, ensures fluid responsiveness for both laptops and smaller viewport ratios.
3. **SVG Shape Renderers:** Instead of HTML element approximations or external asset loads, shapes are rendered via custom inline `<svg>` elements. This guarantees pixel-perfect render quality on all screens and allows standard CSS styling.

---

## Installation & Setup

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

1. **Clone this workspace directory:**
   ```bash
   git clone https://github.com/raphadem/shape-transformer.git
   cd shape-transformer
   ```

2. **Install all dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to the printed local URL (typically `http://localhost:5173`).

---

## Trade-offs & Decisions

- **Styling Simplicity:** Styling has been kept simple and highly readable. A clean modern solid-color layout with grids, subtle card hover offsets, and high contrast SVGs are usec.
- **Lightweight DND Mechanics:** Native HTML5 Drag and Drop API was chosen over third-party libraries. Reducing framework overhead, and allows straightforward DOM events to drive the app.