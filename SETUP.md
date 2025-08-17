# Setup Instructions

Since your current environment has PowerShell execution policy restrictions, follow these steps to get your Tic Tac Toe game running:

## Step 1: Fix PowerShell Execution Policy

Open PowerShell as Administrator and run:
```powershell
Set-ExecutionPolicy RemoteSigned
```

## Step 2: Install Dependencies

Once the execution policy is fixed, run:
```bash
npm install
```

## Step 3: Start Development Server

```bash
npm run dev
```

## Step 4: Build for Production

```bash
npm run build
```

## Alternative: Use the Standalone Version

If you can't fix the environment issues immediately, you can use the `index-standalone.html` file:

1. Open `index-standalone.html` in any web browser
2. The game will work immediately without any build process
3. This version includes all the same features as the React version

## Project Structure

```
tic-tack-toe/
├── src/
│   ├── components/
│   │   ├── Board.jsx          # Game board component
│   │   ├── Square.jsx         # Individual square component
│   │   ├── GameStatus.jsx     # Game status display
│   │   └── RestartButton.jsx  # Restart button component
│   ├── App.jsx                # Main application component
│   ├── main.jsx              # Application entry point
│   └── index.css             # Global styles and Tailwind imports
├── index.html                 # Main HTML file
├── index-standalone.html      # Standalone version (no build required)
├── package.json               # Dependencies and scripts
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── postcss.config.js         # PostCSS configuration
├── README.md                  # Project documentation
├── DEPLOYMENT.md             # Deployment instructions
├── SETUP.md                  # This setup guide
└── .gitignore                # Git ignore file
```

## Features Implemented

✅ **Two-player game** - Players X and O take turns
✅ **Current turn display** - Shows which player's turn it is
✅ **Winner detection** - Highlights winning combinations
✅ **Draw detection** - Identifies when game ends in draw
✅ **Restart option** - Button to reset the game
✅ **Responsive design** - Works on desktop and mobile
✅ **Humanized code** - Clear variable names and component structure
✅ **Tailwind CSS** - Modern, clean styling
✅ **Functional components** - Uses React hooks (useState, useEffect)

## Next Steps

1. **Fix PowerShell execution policy** (see Step 1)
2. **Install dependencies**: `npm install`
3. **Start development**: `npm run dev`
4. **Create GitHub repository** and push your code
5. **Deploy to Netlify/Vercel** using the deployment guide

## Testing the Game

The game includes:
- Click any empty square to place your mark
- Automatic turn switching between X and O
- Winner detection with highlighted winning line
- Draw detection when board is full
- Restart button to play again
- Responsive design for all screen sizes

## Support

If you encounter issues:
1. Check that Node.js is installed (version 16+)
2. Ensure PowerShell execution policy allows script execution
3. Try using the standalone HTML version as a fallback
4. Review the error messages for specific guidance

