# The Mysterious Affair at Styles

The production entry point is `index.html`. Chapter I, *I Go to Styles*, adapts the [opening of the novel](https://www.gutenberg.org/files/863/863-h/863-h.htm) with new dialogue and optional confidences. Its cast and story live in `public/arrival/`. The final page continues to Chapter II at `/two-breakfasts/`. This second chapter is an original variation.

The five chapters share the reader, styles and licensed fonts from `public/breakfast/`. Saves are browser-local. The first chapter’s choices can alter the transition but never decide the second chapter’s ending. Original standalone saves remain accessible at `/two-breakfasts/?standalone=1`.

 The previous React source and `/api/play` handler are retained for the earlier project. This chapter makes no requests to the legacy API or Supabase.

Run `node --test tests/*.test.js` on Node 22 or later. For local play, use `npm run dev` for the authored chapter or `vercel dev` for the serverless integration.

## Improvisation

Set the sensitive server variable `GEMINI_API_KEY` on the intended Vercel environment and redeploy. Leave it unset to disable improvisation. Never use a client-side Vite prefix for this key.

The availability check at `GET /api/aside` returns only a boolean. When enabled, players can untick the Gemini option to keep all actions local. The preference persists across chapters in that browser.

The rules in `story.js` run first. The browser sends only unmatched typed actions with chapter and scene identifiers to `POST /api/aside`. The function supplies a fixed, spoiler-free scene description. Model output is short prose only. It can change a reaction in the notebook but has no control over clues, character state, pacing or endings. Generated lines are marked in the completed account.

The function limits input and output size, checks browser origin, times out after 4.2 seconds and throttles bursts per warm instance. Set an appropriate provider quota for a project-wide limit. Blocked, failed or late responses leave the local game playable. No player text is logged by the handler.

## Chapter III · The Broken Cup

Continue from the final page of Chapter II or open `/broken-cup/` to try the investigation. A direct visit with no completed Chapter II uses the ordinary timeline. The reader restores the matching Chapter II outcome from this browser and keeps the alternate route private. Use the same browser and deployment for all three chapters. The standalone Chapter II link preserves its separate history.

The bedroom is a single 3:2 miniature. The three focus areas in `public/broken-cup/room.css` match the composition of `floor.webp`. You can examine the objects again without spending a turn. Compare the evidence, decide how to question Lawrence, then choose what to tell John. The saved report and Lawrence’s confidence are separate, so a later chapter can distinguish what Hastings knows from what he has told the family.

## Chapter IV · The Little Grey Cells

Continue from Chapter III in the same browser and deployment to bring your evidence and confidences to Leastways Cottage. Opening `/grey-cells/` without a previous investigation starts with the ordinary timeline and a shorter notebook. A new Chapter III report starts a new interview.

The two sets and twelve poses use the same reader as the previous chapters. Use the scene controls to examine a detail without spending a turn. The notebook lets Hastings choose which piece of evidence to discuss. Reduced motion holds a single pose for each reaction.

## Chapter V · A Little Discretion

Continue from a successful return to the gates in Chapter IV or open `/discretion/` for a standalone interview. Play on the same deployment in the same browser to carry forward previous choices and confidences. The chapter uses four sets and two character sheets, loaded only for this interview.

Hastings leads the questioning. Consult Poirot during the interview or debrief afterwards. Questions, tentative theories and supported objections are distinct from accusations. The second unsupported accusation in this chapter earns a warning and the third ends the visit. The save records that ending until the player chooses to replay. The optional model can supply an aside but cannot award clues or change the ending.

## Chapter VI · A Question of Identification

Continue from the end of Chapter V or start at `/identification/`. The ordinary interviews establish the alibi. Questioning technique, independent corroboration and the account given to Poirot decide how close Japp is to arresting Alfred. The saved `risk` is `imminent`, `urgent` or `delayed`. A typed deduction is recorded separately from the proof supporting it. The optional Gemini aside cannot change the evidence, the report or the police response.

Across Chapters I–VI the reader counts unsupported charges in the current playthrough. A second earns a warning. A third ends the visit. Retracting an accusation may mend a relationship but does not erase the entry. Replaying a chapter keeps earlier charges and replaces that chapter’s choices. Old saves retain recorded charges up to a final warning. Standalone saves follow their own history.

## Chapter VII · Five Minutes

Continue from a successful Chapter VI or open `/five-minutes/` directly. Earlier saves without a Chapter VI run ID are supported. The linked investigation selects Japp’s opening, Emily’s timeline, Hastings’s evidence and the cumulative warning count. A fresh standalone chapter starts at the gates with an unverified alibi.

The drawing room is one 3:1 miniature. Swipe or drag, use the arrows, or tab to a character. Reading, inspecting, and consulting Poirot cannot weaken the case. Japp’s decision depends on the Chapter VI investigation, verifiable testimony, and interruptions. The chapter records the decision in `arrest` (delay, question, arrest), a breach of confidence in `disclosed`, the hidden inference and reactions in the notebook, and any departure from the corridor post in `strayed`. Gemini may improvise an aside only. The corridor stays local.

Run `node --test tests/*.test.js` for the reader, story and aside tests.

## Chapter VIII · Within Earshot

Continue from Five Minutes or open `/earshot/` directly. The linked chapter follows all three police decisions. It retains the experiment, Emily’s timeline, the handling of earlier confidences and the cumulative warning count. The arrest route remains playable.

The house icon beside Notebook opens the upper floor. Choose a room to see its illustration and current testimony. Inspecting and returning never moves the interview. The room definitions in `public/earshot/house.js` supply labels, crop centres, observations and notebook keys for reuse in later chapters. The interviews and private debrief are local. Gemini can only colour unfamiliar interruptions.

Run `node --test tests/*.test.js` to include the VIII routes, carry-over, optional actions, restart and aside checks.

## Chapter IX · The Extra Cup

Continue from a completed Chapter VIII or open `/extra-cup/`. The standalone opening assumes Alfred is free. When VIII records his arrest, the road scene offers a stop at the police station. The letter and Hastings’s corroboration are recorded separately. Alfred stays in custody without both.

The two-floor house adds new observations to the notebook without leaving the interview. The chapter keeps earlier confidences, the proposal and Cynthia’s commission, as well as discoveries about the coffee service. Inspect the cups or type an action. The optional call to Poirot appears after the last line. The next chapter can distinguish Lawrence’s confession, early recovery of the cup, the sugar observation and whether Alfred was released from the saved state.

Run `node --test tests/*.test.js` for all nine chapters.

## Chapter X · Ring for Dorcas

Continue from a completed Chapter IX or open `/dorcas/`. The cottage, morning room, bell board, croquet lawn, French windows, photographs and doorstep use the shared reader and two-floor house. The bell switch remembers the local sound preference. No sound plays on load, replay or restoration. A visual response and text accompany each strike.

A private deduction about Monday requires typed investigation. Mary leaves her feelings implicit. Japp checks the milk round if Alfred was still in custody. John’s arrest follows on every completed route, with the charge following Emily’s timeline. The save records the late release, the request to check the parcel, Lawrence’s confidence and whether Hastings disclosed it. Run `node --test tests/*.test.js` for all ten chapters.

## Chapter XI · A House of Cards

Continue from Chapter X or open `/cards/`. Look around the Old Bailey, then inspect the drawer and decide what to send Sir Ernest. A completed investigation of the parcel gives a second way to challenge the evidence against John. The outcome of Lawrence’s cross-examination is recorded independently. Emily only appears on the attempted murder route. Two disruptions result in removal from court. The game-wide unsupported accusation limit still applies.

At Kensington the reader can leave a theory for the finale. The notes to counsel and the private page use local rules. The final saved account includes `defence`, `lawrenceHelped`, `loveDisclosed`, `removed`, `fallen`, `sealed` and, if entered, `theory`. Treat a missing flag as false. Read the theory only when sealed. Run `node --test tests/*.test.js` to check all eleven chapters.

## Chapter XII · The Last Link

Continue from XI or open `/last-link/`. The private deduction sheet supports a principal, an accomplice, a method, an intended night and a short explanation. The prior sealed account is available to reread or explicitly copy. The sheet works offline. A separate unchecked option, when Gemini is configured, sends only the explanation for interpretation. A model response is limited to three flags and cannot supply the solution or decide a charge.

For the epilogue, read the completed XII save linked to the current XI run. `sheet` records the original choices, `reason` the interpretation, and `methodRight`, `caughtMonday`, `linkedNight`, `solvedTrap`, `guided`, `partner`, `proof`, `slip`, `bluff` and `kept` record how Hastings participated. Omitted flags are false. Mary always speaks in public. Only a confirmed third unsupported public accusation ends the inquiry. The epilogue is a separate chapter. Run `node --test tests/*.test.js` to check all twelve chapters.

### XIII · Poirot Explains

Continue from a completed XII or open /epilogue/ directly. Opening it without a linked save gives the ordinary timeline and no unearned deductions. Poirot accepts typed questions during the interview. When enabled, the existing Gemini service receives unrecognised questions with a scene number and the survival flag. It cannot change chapter state. The notebook keeps the private deduction sheet separate.

The manuscript opens after the garden. First edits start on page IX. Read draft previews the selected text without marginalia or private questions. The ending appends page XIII. The chapter menu links to /epilogue/casebook.html after a volume has been filed. Copies and edits live in this origin’s localStorage under styles.volumes.v1 and survive chapter replays, but not clearing site data. Use Print to keep a separate copy. No database changes.

Run node --test tests/*.test.js to exercise the chapter chain, private interview, archive and Gemini boundary.
