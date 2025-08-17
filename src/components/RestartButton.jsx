function RestartButton({ onRestart }) {
  return (
    <div className="text-center">
      <button
        onClick={onRestart}
        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
      >
        Restart Game
      </button>
    </div>
  )
}

export default RestartButton

