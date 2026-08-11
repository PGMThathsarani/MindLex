import { useNavigate } from "react-router-dom";
import GameCard from "../components/GameCard";

function Home() {
  const navigate = useNavigate();

  const games = [
    {
      id: "word-match",
      title: "Word Match",
      description: "Match words with their correct meanings.",
    },
    {
      id: "memory",
      title: "Memory Challenge",
      description: "Test your memory with this fun challenge.",
    },
    {
      id: "vocabulary",
      title: "Vocabulary Challenge",
      description: "Improve your vocabulary skills.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <header className="flex items-center justify-between bg-white px-8 py-4 shadow">
        <h1 className="text-2xl font-bold text-blue-600">
          MindLex
        </h1>

        <button
          onClick={() => navigate("/login")}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
        >
          Login
        </button>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-6xl px-8 py-10">

        <h2 className="mb-2 text-3xl font-bold">
          Choose a Game
        </h2>

        <p className="mb-8 text-gray-600">
          Select a game to learn and improve your skills.
        </p>

        {/* Game cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {games.map((game) => (
            <GameCard
              key={game.id}
              game={game}
            />
          ))}
        </div>

      </main>
    </div>
  );
}

export default Home;