
import { GameHeader } from "./components/GameHeader"
import { Card } from "./components/card"
import { WinMessage } from "./components/WinMessage";
import { useGameLogic } from "./hoocks/useGameLogic";

const cardValues = [
  "🌸",
  "🪻",
  "🌷",
  "🌼",
  "🌻",
  "🌺",
  "🪷",
  "🌹",
  "🌸",
  "🪻",
  "🌷",
  "🌼",
  "🌻",
  "🌺",
  "🪷",
  "🌹",
]


function App() {
  const {cards, score, moves, isGameComplete, initializeGame, handleCardClick} = useGameLogic(cardValues);

  return (
    <div className="app">
      <GameHeader score={score} moves={moves} onReset={initializeGame}/>

      {isGameComplete && <WinMessage moves={moves}/>}


      <div className="cards-grid">
        {cards.map((card) => (
          <Card card={card} onClick={handleCardClick} />
        ))}
      </div>
    </div>
  )
}

export default App
