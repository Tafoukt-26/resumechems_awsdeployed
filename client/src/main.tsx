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
    
    // Add "Open in Safari" button for LinkedIn popup
    addOpenInSafariButton();
    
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

// Add "Open in Safari" button for LinkedIn users
function addOpenInSafariButton() {
  // Don't add multiple buttons
  if (document.getElementById('open-in-safari-btn')) return;
  
  const button = document.createElement('div');
  button.id = 'open-in-safari-btn';
  button.innerHTML = `
    <div style="
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 10000;
      background: #0A66C2;
      color: white;
      padding: 12px 16px;
      border-radius: 8px;
      font-family: Arial, sans-serif;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
      border: 2px solid white;
    ">
      🌍 Open in Safari
    </div>
  `;
  
  button.onclick = function() {
    const currentUrl = window.location.href;
    // This will prompt the user to open in Safari
    window.open(currentUrl, '_blank');
  };
  
  document.body.appendChild(button);
  
  // Auto-hide after 10 seconds
  setTimeout(() => {
    if (button.parentNode) {
      button.style.transition = 'opacity 0.5s';
      button.style.opacity = '0';
      setTimeout(() => {
        button.remove();
      }, 500);
    }
  }, 10000);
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
