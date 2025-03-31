import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  :root {
    --color-primary: #27548A;
    --color-primary-light: #27548A;
    --color-secondary: #183B4E;
    --color-accent: #DDA853;
    --color-background: #F5EEDC;
    --color-text: #183B4E;
    --color-text-light: #27548A;
    --color-heading: #27548A;
    --color-link: #27548A;
    --color-button: #27548A;
    --color-button-hover: #183B4E;
    --shadow-soft: 0 4px 6px rgba(24, 59, 78, 0.1);
    --shadow-medium: 0 8px 15px rgba(24, 59, 78, 0.15);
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
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1, h2, h3, h4, h5, h6 {
    color: var(--color-heading);
    margin-bottom: 0.5rem;
    line-height: 1.2;
  }

  p {
    margin-bottom: 1rem;
  }

  a {
    color: var(--color-link);
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }

  img {
    max-width: 100%;
    height: auto;
  }

  code {
    font-family: 'Courier New', monospace;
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
    0% { box-shadow: 0 0 5px rgba(39, 84, 138, 0.5); }
    100% { box-shadow: 0 0 20px rgba(39, 84, 138, 0.9); }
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
