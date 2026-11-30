# Interactive Rails UI mockup

Open `index.html` in a browser. No build, dependencies, credentials or server are required. The HTML, CSS, JavaScript and SVG artwork are all local.

For a local HTTP preview, run this command from this directory:

```sh
python3 -m http.server 8081
```

Then open `http://localhost:8081`.

## Included interactions

- **Queue:** account columns/list, search and account filters, per-account pause/resume, queue reordering with before/after times, fixed-time rescheduling and target cancellation.
- **Composer:** shared content, account-specific overrides, reset to shared, media selection, alt text, saved drafts, independent queue/fixed/now times and a publication count. “Use this time for all” is explicit and preserves overrides.
- **Calendar:** week/month/agenda, date navigation, account filtering, target selection and independent rescheduling.
- **Media:** local uploads/previews, media filters, original/version selection, simulated conversion controls and cached alternative versions at the upper right of the selected-file panel.
- **Drafts, History, Accounts and Settings:** editable drafts, sample publication results, uncertain-result confirmation, connection states, posting-slot editing and installed-provider toggles.
- Keyboard-accessible controls, native dialogs, responsive layouts, reduced-motion support and an `N` shortcut for a new post outside form fields.

## Media version convention

All alternative versions are retained as browser-local demo metadata. They appear in **Versions of [original filename]** at the top of the right-hand file panel.

```text
{original_stem}_modified_{format}_encoding_{width}x{height}.{extension}
tortilla.png → tortilla_modified_webp_encoding_1920x1080.webp
```

The filename uses the calculated output dimensions. The original is retained. Repeating identical demo settings selects the existing variant; distinct settings retain separate version records even when the filename is identical. No extra filename suffix is introduced.

## Prototype boundaries

- Publishing, account connections, provider plugins and encoding are **simulated**. There are no requests to Rails, FFmpeg or social services.
- Posts, schedules and version metadata persist in `localStorage`. The **Reset demo** control restores the sample data. If storage is blocked, changes last for the current page session.
- Uploaded source media remains local and can be previewed during the current page session. Uploaded bytes and generated outputs are not persisted or encoded by this prototype. After reload, retained metadata uses the sample artwork. In-flight simulated processing is marked interrupted on reload.
- The sample video is SVG artwork, not a playable clip. A locally uploaded video can be played using the browser's native controls.
- WebP is shown to reflect the requested naming/conversion design. It is not supported by the current FFmpeg service contract. This prototype does not change that API.
- The demonstration starts on **30 November 2026** in **America/Toronto**, with sample targets on 1–2 December. Slot previews use this fixed demonstration date; production timezone/DST scheduling is not implemented here.
- Calendar blocks are selected and rescheduled with explicit controls; drag-and-drop is not implemented. A list/agenda and Move controls provide alternatives.
- This is a UI reference, not an implemented Rails application or a deployment artifact.

## Files

| File | Purpose |
|---|---|
| `index.html` | App shell, navigation, dialog and local upload input |
| `styles.css` | Design tokens, screen layouts and responsive styles |
| `app.js` | Sample state, browser-local persistence and interactions |
| `assets/workbench.svg` | Original, self-contained sample media artwork |

Based on the approved queue, composer, calendar and media mockups and the 30 November media-version amendment. No GitHub workflow or release setup is included in this directory.
