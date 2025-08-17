import Square from './Square'

function Board({ squares, onSquareClick, winner }) {
  const renderSquare = (index) => {
    return (
      <Square
        key={index}
        value={squares[index]}
        onClick={() => onSquareClick(index)}
        isWinningSquare={winner && getWinningSquares(squares, winner).includes(index)}
      />
    )
  }

  const getWinningSquares = (squares, winner) => {
    const winningLines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ]

    for (let line of winningLines) {
      const [a, b, c] = line
      if (squares[a] === winner && squares[b] === winner && squares[c] === winner) {
        return line
      }
    }
    return []
  }

  return (
    <div className="grid grid-cols-3 gap-3 mb-8">
      {Array(9).fill(null).map((_, index) => renderSquare(index))}
    </div>
  )
}

export default Board

