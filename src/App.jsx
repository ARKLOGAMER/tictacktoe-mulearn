import { useState, useEffect } from 'react'
import Board from './components/Board'
import GameStatus from './components/GameStatus'
import RestartButton from './components/RestartButton'

function App() {
  const [gameState, setGameState] = useState({
    squares: Array(9).fill(null),
    currentPlayer: 'X',
    winner: null,
    isDraw: false,
    gameOver: false
  })

  const checkWinner = (squares) => {
    const winningLines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ]

    for (let line of winningLines) {
      const [a, b, c] = line
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a]
      }
    }
    return null
  }

  const checkDraw = (squares) => {
    return squares.every(square => square !== null)
  }

  const handleSquareClick = (index) => {
    if (gameState.gameOver || gameState.squares[index]) {
      return
    }

    const newSquares = [...gameState.squares]
    newSquares[index] = gameState.currentPlayer

    const winner = checkWinner(newSquares)
    const isDraw = !winner && checkDraw(newSquares)
    const gameOver = winner || isDraw

    setGameState(prev => ({
      ...prev,
      squares: newSquares,
      currentPlayer: prev.currentPlayer === 'X' ? 'O' : 'X',
      winner,
      isDraw,
      gameOver
    }))
  }

  const restartGame = () => {
    setGameState({
      squares: Array(9).fill(null),
      currentPlayer: 'X',
      winner: null,
      isDraw: false,
      gameOver: false
    })
  }

  useEffect(() => {
    if (gameState.winner || gameState.isDraw) {
      setGameState(prev => ({ ...prev, gameOver: true }))
    }
  }, [gameState.winner, gameState.isDraw])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Tic Tac Toe
        </h1>
        
        <GameStatus 
          currentPlayer={gameState.currentPlayer}
          winner={gameState.winner}
          isDraw={gameState.isDraw}
          gameOver={gameState.gameOver}
        />
        
        <Board 
          squares={gameState.squares}
          onSquareClick={handleSquareClick}
          winner={gameState.winner}
        />

        
        <RestartButton onRestart={restartGame} />
      </div>
    </div>
  )
}

export default App
