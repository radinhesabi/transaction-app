import { useNavigate } from "react-router-dom";

function LoadTransactions() {
  const navigate = useNavigate();
  return (
    <button
      className="load-transactions-btn"
      onClick={() => {
        navigate("transactions");
      }}
    >
      Load transactions
    </button>
  );
}

export default LoadTransactions;
