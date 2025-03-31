import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { pdfjs } from 'react-pdf';

// Initialize PDF.js worker with fake worker for simplicity
pdfjs.GlobalWorkerOptions.workerSrc = '';

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
