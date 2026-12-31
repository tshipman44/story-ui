# Two Breakfasts

The production entry point is `index.html`. Vite serves the chapter, art and licensed fonts from `public/breakfast/`. The previous React source and `/api/play` handler are retained for the earlier project. This chapter makes no requests to the legacy API or Supabase.

Run `node --test tests/breakfast.test.js` on Node 22 or later. For local play, use `npm run dev` for the authored chapter or `vercel dev` for the serverless integration.

## Improvisation

Set the sensitive server variable `GEMINI_API_KEY` on the intended Vercel environment and redeploy. Leave it unset to disable improvisation. Never use a client-side Vite prefix for this key.

The availability check at `GET /api/aside` returns only a boolean. When enabled, players can untick the Gemini option to keep all actions local. The preference persists across chapters in that browser.

The rules in `story.js` run first. The browser sends only unmatched typed actions and a scene index to `POST /api/aside`. The function supplies a fixed, spoiler-free scene description. Model output is short prose only. It can change a reaction in the notebook but has no control over clues, character state, pacing or endings. Generated lines are marked in the completed account.

The function limits input and output size, checks browser origin, times out after 4.2 seconds and throttles bursts per warm instance. Set an appropriate provider quota for a project-wide limit. Blocked, failed or late responses leave the local game playable. No player text is logged by the handler.
