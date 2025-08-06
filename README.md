# Fourier Playground

A fun, playful Fourier analysis and visualization tool built with React, TypeScript, and Vite. Explore the fascinating world of Fourier transforms through interactive wave decomposition and cycloid plotting.

## Features

### 🎨 Two Interactive Modes

**Wave Decomposer Mode**
- Draw arbitrary waves and see them decomposed into sine components
- Freehand and vector drawing modes with Bezier curves
- Real-time Fourier analysis using FFT
- Export reconstructed waves as SVG

**Cycloid Plotter Mode**
- Draw closed loops and watch them reconstructed with rotating epicycles
- Animated visualization with play/pause and speed controls
- Export standalone HTML/JavaScript epicycle plotters

### 🛠️ Drawing Tools

- **Freehand Mode**: Smooth, anti-aliased drawing with pencil tool
- **Vector Mode**: Precise Bezier curve editing with control handles
- **Eraser Tool**: Clear canvas and start fresh
- **Mode Switching**: Seamlessly switch between drawing modes

### 📱 Responsive Design

- Adaptive layout that switches between stacked (mobile) and side-by-side (desktop)
- Optimized panel sizing for maximum viewport usage
- Touch-friendly controls for mobile devices

### 🎯 Advanced Controls

- Component count adjustment with real-time updates
- Animation speed control for cycloid mode
- Export functionality for both modes
- Visual indicators for overflow components

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd fourier-playground
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

## Usage

### Wave Decomposer Mode

1. **Switch to Wave Mode**: Click the audio waveform icon in the input panel toolbar
2. **Draw a Wave**: Use the pencil tool to draw a wave from left to right
3. **Adjust Components**: Use the +/- buttons to control how many sine components to show
4. **Export**: Click the download icon to save the visualization as SVG

### Cycloid Plotter Mode

1. **Switch to Cycloid Mode**: Click the circle arrow icon in the input panel toolbar
2. **Draw a Loop**: Draw a closed loop (starts with a circle by default)
3. **Animate**: Use the play/pause button to start the epicycle animation
4. **Control Speed**: Use the turtle/rabbit icons to adjust animation speed
5. **Export**: Click the download icon to save a standalone HTML file

### Drawing Modes

- **Freehand**: Click and drag to draw smooth lines
- **Vector**: Click to add Bezier control points, drag to adjust
- **Eraser**: Click to clear the canvas

## Technical Details

### Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **FFT**: fft-js library
- **Canvas**: HTML5 Canvas API

### Architecture

```
src/
├── components/          # React components
│   ├── Canvas.tsx      # Drawing canvas
│   ├── Toolbar.tsx     # Control toolbar
│   ├── WaveDecomposer.tsx  # Wave visualization
│   ├── CycloidPlotter.tsx  # Epicycle animation
│   ├── InputPanel.tsx  # Input panel wrapper
│   └── OutputPanel.tsx # Output panel wrapper
├── hooks/              # Custom React hooks
│   ├── useCanvas.ts    # Canvas drawing logic
│   ├── useFourier.ts   # FFT computations
│   └── useResponsiveLayout.ts # Responsive layout
├── utils/              # Utility functions
│   ├── fft.ts          # Fourier analysis
│   ├── bezier.ts       # Bezier curve math
│   ├── svgExport.ts    # SVG export
│   └── htmlExport.ts   # HTML export
└── types.ts            # TypeScript definitions
```

### Key Features

- **Real-time FFT**: Computes Fourier components as you draw
- **Bezier Curves**: Smooth vector drawing with control handles
- **Responsive Design**: Adapts to different screen sizes
- **Export Functionality**: Save visualizations as SVG or HTML
- **Accessibility**: ARIA labels and keyboard navigation
- **Performance**: Optimized canvas rendering and FFT calculations

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Inspired by the mathematical beauty of Fourier transforms
- Built with modern web technologies for educational and creative purposes
- Special thanks to the FFT-js library for efficient Fourier computations # fourier-playground
