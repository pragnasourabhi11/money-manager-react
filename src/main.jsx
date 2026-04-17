import React from "react";
import ReactDOM from "react-dom/client";
import FinanceApp from "./components/finance/FinanceApp";
import "./finance.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <FinanceApp />
  </React.StrictMode>
);
