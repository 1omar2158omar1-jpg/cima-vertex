// server-dist is copied here by scripts/prepare-netlify.mjs during build
import serverHandler from "./server-dist/server.js";

export default async function handler(req, context) {
  return serverHandler.fetch(req, {}, context);
}

export const config = {
  path: "/*",
};
