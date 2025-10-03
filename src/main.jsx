import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { nav } from "./db/db.js";
import { info } from "./db/db.js";
import { head } from "./db/db.js";
import { buyvila } from "./db/db.js";

import "./index.css";

createRoot(document.getElementById("root")).render(
  <App nav={nav} info={info} head={head} buy={buyvila} />
);
