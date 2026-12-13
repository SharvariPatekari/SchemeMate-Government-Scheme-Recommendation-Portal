import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";   // ✅ Add this line

import App from "./App";
import { LanguageProvider } from "./context/LanguageContext";
import { GoogleOAuthProvider } from "@react-oauth/google";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <LanguageProvider>
    <GoogleOAuthProvider clientId="484307657602-lb2j0dpkevab5asmbp7q4252aivrk4v8.apps.googleusercontent.com">
      <App />
    </GoogleOAuthProvider>
  </LanguageProvider>
);