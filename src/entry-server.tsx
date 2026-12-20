import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";

// Build-time prerender entry: renders the Overview page ("/") to an HTML string.
export function render(url = "/"): string {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
}
