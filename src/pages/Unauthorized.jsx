import { useNavigate } from "react-router-dom";

function Unauthorized() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">

      <div className="rounded-2xl bg-white p-10 text-center shadow-lg">

        <h1 className="mb-4 text-3xl font-bold text-red-600">
          Login Required
        </h1>

        <p className="mb-6 text-gray-600">
          You need to login before you can play this game.
        </p>

        <button
          onClick={() => navigate("/login")}
          className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
        >
          Login
        </button>

      </div>

    </div>
  );
}

export default Unauthorized;