import { useNavigate, useParams } from "react-router-dom";

function GameOverview() {
  const { gameId } = useParams();
  const navigate = useNavigate();

  const games = {
    "word-match": {
      title: "Word Match",
      description:
        "Match each word with its correct meaning and improve your vocabulary.",
      difficulty: "Easy",
      questions: 10,
    },

    memory: {
      title: "Memory Challenge",
      description:
        "Test your memory by remembering and matching different items.",
      difficulty: "Medium",
      questions: 10,
    },

    vocabulary: {
      title: "Vocabulary Challenge",
      description:
        "Challenge yourself with vocabulary questions and improve your language skills.",
      difficulty: "Medium",
      questions: 10,
    },
  };

  const game = games[gameId];

  if (!game) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <h1 className="text-2xl font-bold">
          Game not found
        </h1>
      </div>
    );
  }

  const handlePlay = () => {
    navigate(`/game/${gameId}/play`);
  };

  return (
    <div className="min-h-screen bg-gray-100">

      <main className="mx-auto max-w-3xl px-6 py-16">

        <div className="rounded-2xl bg-white p-8 shadow-lg">

          <h1 className="mb-4 text-4xl font-bold">
            {game.title}
          </h1>

          <p className="mb-8 text-lg text-gray-600">
            {game.description}
          </p>

          <div className="mb-8 grid grid-cols-2 gap-4">

            <div className="rounded-lg bg-gray-100 p-4">
              <p className="text-sm text-gray-500">
                Difficulty
              </p>

              <p className="font-bold">
                {game.difficulty}
              </p>
            </div>

            <div className="rounded-lg bg-gray-100 p-4">
              <p className="text-sm text-gray-500">
                Questions
              </p>

              <p className="font-bold">
                {game.questions}
              </p>
            </div>

          </div>

          <button
            onClick={handlePlay}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Play Now
          </button>

        </div>

      </main>
    </div>
  );
}

export default GameOverview;