// Site Worker: serves the static assets unchanged, and returns Markdown instead of HTML
// when an AI agent sends `Accept: text/markdown` (see markdown.mjs).
import { markdownResponse } from './markdown.mjs';

export default {
  async fetch(request, env) {
    return markdownResponse(request, await env.ASSETS.fetch(request));
  }
};
