import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { BrowserRouter } from "react-router-dom";

// Fix for LinkedIn in-app browser issues
function fixLinkedInBrowserLayout() {
  // Detect LinkedIn in-app browser or iframe context
  const isLinkedInBrowser = /LinkedInApp/i.test(navigator.userAgent) || 
                           window.self !== window.top ||
                           document.referrer.includes('linkedin.com') ||
                           /LinkedIn/i.test(navigator.userAgent);
  
  if (isLinkedInBrowser) {
    console.log('LinkedIn browser detected, applying fixes...');
    
    // Force proper viewport handling
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
      viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, shrink-to-fit=no, viewport-fit=cover');
    }
    
    // Add specific CSS class for LinkedIn context
    document.body.classList.add('linkedin-context');
    document.documentElement.classList.add('linkedin-context');
    
    // Force aggressive layout fixes
    document.body.style.width = '100%';
    document.body.style.maxWidth = '100%';
    document.body.style.overflowX = 'hidden';
    

    
    // Force layout recalculation multiple times
    setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 100);
    
    setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 500);
    
    setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 1000);
  }
}



// Run the fix when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', fixLinkedInBrowserLayout);
} else {
  fixLinkedInBrowserLayout();
}

// Also run after window loads as fallback
window.addEventListener('load', fixLinkedInBrowserLayout);

// Apply fixes whenever page becomes visible (important for LinkedIn)
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    setTimeout(fixLinkedInBrowserLayout, 100);
  }
});

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
