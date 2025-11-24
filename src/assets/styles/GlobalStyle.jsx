import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Lato', sans-serif;
    background-color: #f9f9f9;
    color: #333;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: 'Lato', sans-serif;
    font-weight: 600;
  }

  button {
    font-family: 'Lato', sans-serif;
  }

  input, select, textarea {
    font-family: 'Lato', sans-serif;
  }
`;

export default GlobalStyle;
