import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/karla";
import "@fontsource/poppins/300.css";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<App />
	</StrictMode>,
);
