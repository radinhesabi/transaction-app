import "./App.css";
import { Route, Routes } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import TransactionsList from "./pages/TransactionsList";
import { Toaster } from "react-hot-toast";
import LoadTransactions from "./pages/LoadTransactions";

function App() {
  return (
    <>
      <Toaster
        toastOptions={{
          style: {
            fontFamily: '"Roboto", sans-serif',
            fontSize: "14px",
            fontWeight: "500",
            lineHeight: "1.5",
            maxWidth: "380px",
            padding: "16px 20px",
            borderRadius: "12px",
            boxShadow:
              "0 4px 20px rgba(0, 0, 0, 0.12), 0 1px 3px rgba(0, 0, 0, 0.08)",
            border: "1px solid #eaeaea",
            background: "linear-gradient(135deg, #ffffff, #f8f9fa)",
            color: "#333333",
            backdropFilter: "blur(10px)",
            transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
          },
          success: {
            style: {
              background: "linear-gradient(135deg, #ffffff, #f0fff4)",
              border: "1px solid rgba(16, 185, 129, 0.3)",
              borderLeft: "4px solid #10b981",
              color: "#065f46",
            },
            iconTheme: {
              primary: "#10b981",
              secondary: "#ffffff",
            },
            duration: 750,
            loading: {
              style: {
                background: "linear-gradient(135deg, #ffffff, #f0f9ff)",
                border: "1px solid rgba(67, 210, 210, 0.3)",
                borderLeft: "4px solid rgba(67, 210, 210, 0.9)",
              },
              iconTheme: {
                primary: "rgba(67, 210, 210, 0.9)",
                secondary: "#ffffff",
              },
              duration: Infinity,
            },
          },
        }}
      />
      <Routes>
        <Route path="/" element={<LandingPage />}>
          <Route index element={<LoadTransactions />} />
          <Route path="transactions" element={<TransactionsList />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
