function Square({ value, onClick, isWinningSquare }) {
  const getSquareStyles = () => {
    let baseStyles = "w-20 h-20 border-2 border-gray-300 rounded-lg flex items-center justify-center text-3xl font-bold cursor-pointer transition-all duration-200 hover:bg-gray-50"
    
    if (isWinningSquare) {
      baseStyles += " bg-green-100 border-green-500 text-green-700"
    } else if (value === 'X') {
      baseStyles += " text-blue-600"
    } else if (value === 'O') {
      baseStyles += " text-red-600"
    } else {
      baseStyles += " text-gray-400"
    }
    
    return baseStyles
  }

  return (
    <button
      className={getSquareStyles()}
      onClick={onClick}
      disabled={value !== null}
    >
      {value}
    </button>
  )
}

export default Square

