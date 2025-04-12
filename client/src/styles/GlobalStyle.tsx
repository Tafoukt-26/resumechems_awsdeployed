import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  :root {
    /* Purple and white themed color palette */
    --color-primary: #8A2BE2; /* Vibrant purple */
    --color-primary-light: #9B59B6; /* Lighter purple */
    --color-primary-dark: #5D3FD3; /* Darker purple */
    
    --color-secondary: #F8F8F8; /* Very light gray for secondary elements */
    --color-secondary-light: #FFFFFF; /* Pure white */
    
    --color-accent: #7D3C98; /* Another purple shade */
    --color-accent-light: #BB8FCE; /* Soft lavender */
    
    --color-background: #FFFFFF; /* White background */
    --color-card-bg: #F8F8F8; /* Very light gray for cards */
    
    --color-text: #333333; /* Dark gray text */
    --color-text-light: #555555; /* Medium gray text */
    --color-text-muted: #777777; /* Lighter gray text */
    
    --color-heading: #5D3FD3; /* Dark purple for headings */
    --color-link: #8A2BE2; /* Purple for links */
    
    --color-button: #8A2BE2; /* Purple buttons */
    --color-button-hover: #9B59B6; /* Lighter purple on hover */
    
    --color-border: #EEEEEE; /* Light gray borders */
    
    /* Shadows */
    --shadow-soft: 0 4px 6px rgba(0, 0, 0, 0.05);
    --shadow-medium: 0 8px 15px rgba(0, 0, 0, 0.1);
    --shadow-glow: 0 0 15px rgba(138, 43, 226, 0.15);
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: 'Outfit', sans-serif;
    background-color: var(--color-background);
    color: var(--color-text);
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1, h2, h3, h4, h5, h6 {
    color: var(--color-heading);
    margin-bottom: 1rem;
    line-height: 1.3;
    font-weight: 600;
    letter-spacing: 0.5px;
  }

  p {
    margin-bottom: 1.5rem;
    font-size: 1.05rem;
    color: var(--color-text-light);
  }

  a {
    color: var(--color-link);
    text-decoration: none;
    transition: color 0.3s, transform 0.3s;
  }

  a:hover {
    color: var(--color-primary-light);
    text-decoration: none;
  }

  img {
    max-width: 100%;
    height: auto;
    border-radius: 4px;
  }

  code {
    font-family: 'Courier New', monospace;
    background-color: var(--color-secondary-light);
    padding: 0.2em 0.4em;
    border-radius: 3px;
    font-size: 0.9em;
  }

  button {
    cursor: pointer;
    background-color: var(--color-button);
    color: white;
    border: none;
    padding: 10px 18px;
    border-radius: 4px;
    transition: all 0.3s ease;
    font-weight: 500;
    letter-spacing: 0.5px;
    
    &:hover {
      background-color: var(--color-button-hover);
      transform: translateY(-2px);
      box-shadow: var(--shadow-glow);
    }
  }
  
  /* Blog style elements */
  blockquote {
    border-left: 3px solid var(--color-primary);
    padding-left: 1rem;
    margin-left: 0;
    margin-right: 0;
    font-style: italic;
    color: var(--color-text-light);
  }
  
  hr {
    border: none;
    height: 1px;
    background-color: var(--color-border);
    margin: 2rem 0;
  }
  
  /* Animation keyframes */
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
  
  @keyframes glow {
    0% { box-shadow: 0 0 5px rgba(138, 43, 226, 0.3); }
    100% { box-shadow: 0 0 20px rgba(138, 43, 226, 0.7); }
  }

  .animate-float {
    animation: float 3s ease-in-out infinite;
  }

  .animate-glow {
    animation: glow 2s ease-in-out infinite alternate;
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: var(--color-secondary);
  }

  ::-webkit-scrollbar-thumb {
    background: var(--color-primary-dark);
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: var(--color-primary);
  }
  
  /* Blog-style card elements */
  .blog-card {
    background-color: var(--color-card-bg);
    border-radius: 8px;
    padding: 1.5rem;
    margin-bottom: 2rem;
    box-shadow: var(--shadow-soft);
    border-bottom: 3px solid var(--color-primary);
    transition: transform 0.3s, box-shadow 0.3s;
  }
  
  .blog-card:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-glow);
  }
`;

export default GlobalStyle;
