import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  :root {
    /* Light Mode Colors - Pastel Purple Color Palette */
    --color-primary: #8A6CC9;      /* Darker pastel purple - better contrast as accent */
    --color-primary-light: #A990D5; /* Medium pastel purple */
    --color-primary-dark: #5D4A8A;  /* Deep purple for better contrast */
    
    /* Light Mode - Clean & Simple Color Scheme */
    --color-background: #FFFFFF;    /* Clean white background */
    --color-card: #F9F7FC;          /* Very light purple tint for cards */
    --color-border: #E9E4F0;        /* Light purple for borders */
    
    /* Light Mode Text Colors - Enhanced for readability */
    --color-text: #333333;          /* Darker gray for main text */
    --color-text-light: #555555;    /* Darker gray for secondary text */
    --color-heading: #2A1E47;       /* Deeper purple for headings with better contrast */
    
    /* Light Mode UI Elements - Adjusted for readability */
    --color-link: #6D4BA5;          /* Darker purple for links - better contrast */
    --color-button: #8A6CC9;        /* Darker pastel purple for buttons */
    --color-button-hover: #5D4A8A;  /* Deep purple for button hover */
    --color-accent: #F3EEFF;        /* Very light purple for accents */
    
    /* Button text */
    --color-button-text: #FFFFFF;   /* White text for buttons */
    
    /* Light Mode Shadows */
    --shadow-soft: 0 4px 6px rgba(93, 74, 138, 0.1);
    --shadow-medium: 0 8px 15px rgba(93, 74, 138, 0.15);
    --shadow-card: 0 2px 10px rgba(0, 0, 0, 0.03);
    
    /* Additional Colors */
    --color-code-bg: #F5F5F5;       /* Light gray for code backgrounds */
    --color-success: #4CAF50;       /* Green for success messages - better contrast */
    --color-error: #E53935;         /* Red for error messages - better contrast */
    --color-warning: #FFA000;       /* Amber for warnings - better contrast */
    
    /* Transition properties for smooth theme switching */
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  * {
    transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
  }

  /* Using Google Fonts: Playfair Display & Nunito Sans 
   * Note: The actual font import is in the index.html file */

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  /* Image dark mode handling */
  img {
    transition: filter 0.3s ease;
  }

  .dark img {
    filter: brightness(0.8) contrast(1.1);
  }

  /* Code and pre-formatted text dark mode improvements */
  code, pre {
    background-color: var(--color-code-bg);
    color: var(--color-text);
    border-radius: 4px;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  /* Scrollbar dark mode styling */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: var(--color-background);
  }

  ::-webkit-scrollbar-thumb {
    background: var(--color-border);
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: var(--color-primary);
  }

  body {
    font-family: 'Nunito Sans', sans-serif;
    background-color: var(--color-background);
    color: var(--color-text);
    line-height: 1.7;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-size: 17px;
    letter-spacing: 0.01em;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: 'Playfair Display', serif;
    color: var(--color-heading);
    margin-bottom: 1rem;
    line-height: 1.3;
    font-weight: 600;
  }

  h1 {
    font-size: 2.5rem;
    margin-bottom: 1.5rem;
    letter-spacing: -0.01em;
  }

  h2 {
    font-size: 2rem;
    margin-top: 2rem;
    margin-bottom: 1.2rem;
  }

  h3 {
    font-size: 1.5rem;
    margin-top: 1.8rem;
    margin-bottom: 1rem;
  }

  p {
    margin-bottom: 1.5rem;
    color: var(--color-text);
  }

  a {
    color: var(--color-link);
    text-decoration: none;
    transition: all 0.2s ease;
    border-bottom: 1px solid transparent;
  }

  a:hover {
    border-bottom: 1px solid var(--color-link);
    text-decoration: none;
  }

  img {
    max-width: 100%;
    height: auto;
    border-radius: 8px;
    display: block;
  }
  
  figure {
    margin: 2rem 0;
  }
  
  figcaption {
    font-size: 0.9rem;
    color: var(--color-text-light);
    text-align: center;
    margin-top: 0.5rem;
    font-style: italic;
  }

  blockquote {
    font-family: 'Playfair Display', serif;
    font-style: italic;
    border-left: 3px solid var(--color-primary);
    padding-left: 1.5rem;
    margin: 2rem 0;
    color: var(--color-text-light);
  }

  code {
    font-family: 'Courier New', monospace;
    background-color: var(--color-code-bg);
    padding: 0.2em 0.4em;
    border-radius: 3px;
    font-size: 0.9em;
  }

  button {
    cursor: pointer;
    background-color: var(--color-button);
    color: white;
    border: none;
    padding: 10px 15px;
    border-radius: 4px;
    transition: all 0.3s ease;
    
    &:hover {
      background-color: var(--color-button-hover);
    }
  }
  
  /* Animation keyframes */
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
  
  @keyframes glow {
    0% { box-shadow: 0 0 5px rgba(141, 119, 171, 0.5); }
    100% { box-shadow: 0 0 20px rgba(141, 119, 171, 0.9); }
  }

  .animate-float {
    animation: float 3s ease-in-out infinite;
  }

  .animate-glow {
    animation: glow 2s ease-in-out infinite alternate;
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 10px;
  }

  ::-webkit-scrollbar-track {
    background: var(--color-accent);
  }

  ::-webkit-scrollbar-thumb {
    background: var(--color-primary);
    border-radius: 5px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: var(--color-primary-light);
  }
`;

export default GlobalStyle;
