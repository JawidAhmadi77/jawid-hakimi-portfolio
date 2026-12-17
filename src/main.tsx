import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/hero.css";
import "./styles/luxury.css";
import "./styles/about.css";
import "./styles/skills.css";
import "./styles/projects.css";
import "./styles/cases.css";
import "./styles/experience.css";
import "./styles/services.css";
import "./styles/testimonials.css";
import "./styles/trust.css";
import "./styles/contact.css";
import "./styles/footer.css";
import "./styles/polish.css";
import "./styles/detail.css";
import "./styles/chatbot.css";
import "./styles/product.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
