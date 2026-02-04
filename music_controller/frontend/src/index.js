// // // //import App from "./components/App";
// // // import React from "react";
// // // import { createRoot } from "react-dom/client";
// // // import App from "./components/App";

// // // const container = document.getElementById("root");
// // // const root = createRoot(container);

// // // root.render(<App />);

// // import React from "react";
// // import { createRoot } from "react-dom/client";
// // import App from "./components/App";

// // const container = document.getElementById("app"); // 👈 YAHAN FIX
// // const root = createRoot(container);

// // root.render(<App />);
// import React from "react";
// import { createRoot } from "react-dom/client";
// import App from "./components/App";

// const container = document.getElementById("app");

// const root = createRoot(container);
// root.render(<App />);
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./components/App";

const container = document.getElementById("app");
const root = createRoot(container);
root.render(<App />);
