import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { MyAgendaContextProvider } from "./context/MyContext.jsx";

createRoot(document.getElementById("root")).render(
  <MyAgendaContextProvider>
    <App />
  </MyAgendaContextProvider>,
);
