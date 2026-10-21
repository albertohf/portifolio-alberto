# Huashu motion review — Alberto Fernandes

Scope: iteration of the approved green/ivory portfolio, not a new visual direction. Existing owner instruction: keep the portfolio identity. Guidance consulted directly from alchaincyf/huashu-design: SKILL.md, modules/motion.md, critique-guide.md, animation-pitfalls.md, ui-demo-animation.md. Applied to the existing React website; no video export, audio, dependency install or global skill installation.

## Review based on source inspection
- Concept: preserve the website assembly, launch/dashboard and automation demonstrations; label them illustrative.
- Consistency: preserve approved colours and typography.
- Hierarchy: services already use 18px body and 16px scope; supporting sections still had 12–13px copy. Raise them to 16–18px and controls to at least 14px.
- Craft: scene changes had no pause control and offscreen work continued. Add visible pause/resume, preserve remaining scene time, and suspend CSS plus SVG animation when offscreen or in a hidden browser tab.
- Function: handle runtime reduced-motion preference changes. Stop automatic scene changes and suppress decorative SVG particles in that mode.
- Originality: retain existing illustrated business demonstrations rather than introduce unrelated effects.

## Applied motion storyboard
1. Persistent browser frame anchors the page assembly; content, visual and components follow.
2. Scene changes use a short 450ms arrival; the shared figure remains in place.
3. Supporting sections enter once, 12px over 520ms. Supporting copy follows the heading by 80ms.
4. Curved background lines retain restrained scroll movement, behind the reading layer.
5. Playback controls use the active language. Offscreen, hidden-tab and reduced-motion states stop playback. Resume preserves remaining scene time; replay intentionally restarts the current scene.

## Limits
Code review, not a scored visual audit. No new tests, screenshots or video export performed, respecting the owner's earlier request. Production compilation is the validation for this change.
