import { useMemo, useState } from 'react'
import './App.css'

function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [isXTurn, setIsXTurn] = useState(true)

  const winner = useMemo(() => {
    const winPatterns = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ]
    
    for (const [a, b, c] of winPatterns) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a]
      }
    }

    return null
  }, [board])

  const isDraw = !winner && board.every((cell) => cell !== null)
  const status = winner
    ? `Winner: ${winner}`
    : isDraw
      ? 'It is a draw!'
      : `Current Turn: ${isXTurn ? 'X' : 'O'}`

  const handleSquareClick = (index) => {
    if (board[index] || winner || isDraw) {
      return
    }

    const updatedBoard = [...board]
    updatedBoard[index] = isXTurn ? 'X' : 'O'
    setBoard(updatedBoard)
    setIsXTurn((prevTurn) => !prevTurn)
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setIsXTurn(true)
  }

  return (
    <main className="game">
      <h1>Tic Tac Toe</h1>
      <p className={`status ${winner ? 'win' : isDraw ? 'draw' : ''}`}>{status}</p>

      <div className="board" role="grid" aria-label="Tic Tac Toe board">
        {board.map((value, index) => (
          <button
            key={index}
            type="button"
            className={`square ${value === 'X' ? 'x' : value === 'O' ? 'o' : ''}`}
            onClick={() => handleSquareClick(index)}
            aria-label={`Cell ${index + 1}${value ? `, ${value}` : ''}`}
          >
            {value}
          </button>
        ))}
      </div>

      <button type="button" className="reset" onClick={resetGame}>
        Reset Game
      </button>
    </main>
  )
}

export default App
