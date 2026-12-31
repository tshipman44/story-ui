# The Mysterious Affair at Styles

The production entry point is `index.html`. Chapter I, *I Go to Styles*, adapts the [opening of the novel](https://www.gutenberg.org/files/863/863-h/863-h.htm) with new dialogue and optional confidences. Its cast and story live in `public/arrival/`. The final page continues to Chapter II at `/two-breakfasts/`. This second chapter is an original variation.

The two chapters share the reader, styles and licensed fonts from `public/breakfast/`. Saves are browser-local. The first chapter’s choices can alter the transition but never decide the second chapter’s ending. Original standalone saves remain accessible at `/two-breakfasts/?standalone=1`.

 The previous React source and `/api/play` handler are retained for the earlier project. This chapter makes no requests to the legacy API or Supabase.

Run `node --test tests/*.test.js` on Node 22 or later. For local play, use `npm run dev` for the authored chapter or `vercel dev` for the serverless integration.

## Improvisation

Set the sensitive server variable `GEMINI_API_KEY` on the intended Vercel environment and redeploy. Leave it unset to disable improvisation. Never use a client-side Vite prefix for this key.

The availability check at `GET /api/aside` returns only a boolean. When enabled, players can untick the Gemini option to keep all actions local. The preference persists across chapters in that browser.

The rules in `story.js` run first. The browser sends only unmatched typed actions with chapter and scene identifiers to `POST /api/aside`. The function supplies a fixed, spoiler-free scene description. Model output is short prose only. It can change a reaction in the notebook but has no control over clues, character state, pacing or endings. Generated lines are marked in the completed account.

The function limits input and output size, checks browser origin, times out after 4.2 seconds and throttles bursts per warm instance. Set an appropriate provider quota for a project-wide limit. Blocked, failed or late responses leave the local game playable. No player text is logged by the handler.
