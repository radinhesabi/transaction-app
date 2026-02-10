import { createContext, useState } from "react";
import ConfigTransactions from "../components/ConfigTransactions";
import axios from "axios";
import Transactions from "../components/Transactions";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { useSearchParams } from "react-router-dom";

const ConfigContext = createContext({
  transactions: null,
  setSearchParams: null,
});

function TransactionsList() {
  const [transactions, setTransactions] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const stringedParams = searchParams.toString();

  useEffect(() => {
    async function get() {
      try {
        let url = `http://localhost:3000/transactions?${stringedParams}`;
        const { data } = await axios.get(url);
        setTransactions(data);
      } catch (err) {
        alert(err);
      }
    }
    toast.promise(
      get(),
      {
        loading: "pending",
        success: () => `Data fethed`,
        error: (err) => `${err.message}`,
      },
      {
        style: {
          minWidth: "250px",
        },
        success: {
          duration: 1000,
          icon: "🔥",
        },
      },
    );
  }, [stringedParams]);
  return (
    <ConfigContext.Provider
      value={{ transactions, setSearchParams, searchParams }}
    >
      <ConfigTransactions />
      <Transactions transactions={transactions} />
    </ConfigContext.Provider>
  );
}

export default TransactionsList;
export { ConfigContext };
