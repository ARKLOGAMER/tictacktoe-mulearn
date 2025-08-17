# Tic Tac Toe Game

A modern, responsive Tic Tac Toe game built with React.js and Tailwind CSS.

## Features

- **Two-player gameplay**: Players X and O take turns marking the board
- **Real-time turn display**: Shows which player's turn it is
- **Winner detection**: Automatically detects and highlights winning combinations
- **Draw detection**: Identifies when the game ends in a draw
- **Game restart**: Reset button to start a fresh game
- **Responsive design**: Works seamlessly on both desktop and mobile devices
- **Modern UI**: Clean, beautiful interface with smooth animations

## Technologies Used

- **React.js 18** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript ES6+** - Modern JavaScript features

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd tic-tac-toe
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` folder, ready for deployment.

## Game Rules

- Players take turns placing their mark (X or O) on the board
- The first player to get three of their marks in a row (horizontally, vertically, or diagonally) wins
- If all squares are filled and no player has won, the game is a draw
- Click the "Restart Game" button to start a new game

## Project Structure

```
src/
├── components/
│   ├── Board.jsx          # Game board component
│   ├── Square.jsx         # Individual square component
│   ├── GameStatus.jsx     # Game status display
│   └── RestartButton.jsx  # Restart button component
├── App.jsx                # Main application component
├── main.jsx              # Application entry point
└── index.css             # Global styles and Tailwind imports
```

## Deployment

This project can be easily deployed to:

- **Netlify**: Drag and drop the `dist` folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Use the `gh-pages` package

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the [MIT License](LICENSE).

