function GameStatus({ currentPlayer, winner, isDraw, gameOver }) {
  const getStatusMessage = () => {
    if (winner) {
      return `Player ${winner} wins!`
    } else if (isDraw) {
      return "It's a draw!"
    } else {
      return `Player ${currentPlayer}'s turn`
    }
  }

  const getStatusStyles = () => {
    let baseStyles = "text-center mb-6 p-4 rounded-lg font-semibold text-lg"
    
    if (winner) {
      baseStyles += " bg-green-100 text-green-800 border border-green-200"
    } else if (isDraw) {
      baseStyles += " bg-yellow-100 text-yellow-800 border border-yellow-200"
    } else {
      baseStyles += " bg-blue-100 text-blue-800 border border-blue-200"
    }
    
    return baseStyles
  }

  return (
    <div className={getStatusStyles()}>
      {getStatusMessage()}
    </div>
  )
}

export default GameStatus

