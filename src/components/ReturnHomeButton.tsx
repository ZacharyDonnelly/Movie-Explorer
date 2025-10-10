import { useNavigate } from "react-router";

const ReturnHomeButton: React.FC = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/")}
      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold text-sm transition-colors"
    >
      ← Home
    </button>
  );
};

export default ReturnHomeButton;
