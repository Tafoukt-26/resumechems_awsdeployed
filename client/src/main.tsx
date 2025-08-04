import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { BrowserRouter } from "react-router-dom";

// Fix for LinkedIn in-app browser issues
function fixLinkedInBrowserLayout() {
  // Detect LinkedIn in-app browser or iframe context
  const isLinkedInBrowser = /LinkedInApp/i.test(navigator.userAgent) || 
                           window.self !== window.top ||
                           document.referrer.includes('linkedin.com');
  
  if (isLinkedInBrowser) {
    // Force proper viewport handling
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
      viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, shrink-to-fit=no');
    }
    
    // Add specific CSS class for LinkedIn context
    document.body.classList.add('linkedin-context');
    
    // Force layout recalculation
    setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 100);
  }
}

// Run the fix when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', fixLinkedInBrowserLayout);
} else {
  fixLinkedInBrowserLayout();
}

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
