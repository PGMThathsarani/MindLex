import { useNavigate } from "react-router-dom";

function GameCard({ game }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/game/${game.id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="cursor-pointer rounded-xl bg-white p-6 shadow-md transition hover:scale-105 hover:shadow-lg"
    >
      <h2 className="mb-2 text-xl font-bold">
        {game.title}
      </h2>

      <p className="mb-4 text-gray-600">
        {game.description}
      </p>

      <button className="rounded-lg bg-blue-600 px-4 py-2 text-white">
        View Game
      </button>
    </div>
  );
}

export default GameCard;