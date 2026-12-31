import { onRequestPost } from "../functions/api/contact.js";

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/contact" || pathname === "/api/contact/") {
      if (request.method !== "POST") {
        return new Response("Method not allowed.", {
          status: 405,
          headers: { Allow: "POST" },
        });
      }
      return onRequestPost({ request, env });
    }
    return env.ASSETS.fetch(request);
  },
};
