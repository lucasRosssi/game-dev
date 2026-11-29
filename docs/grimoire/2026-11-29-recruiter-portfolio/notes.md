# Implementation notes: recruiter-portfolio

Plan: docs/grimoire/2026-11-29-recruiter-portfolio/plan.md. Mode: in-session. Started: 2026-11-29.

## Decisions
- Task 3: CRF 32 was the first step under 3,145,728 bytes (28 and 30 were over), but the encode was not used; see Deviations.
- Branch: stayed on `main`, as the spec's decision table records (small commits on `main`, each message approved first).

## Deviations
- Task 2, Step 1: the plan said `git rm -r`; the auto-mode permission check blocked it, and `git rm` stages, which needs Lucas's ask. Deleted with plain `rm -r` on Lucas's go-ahead; the deletions are staged with the commit. Conservative: yes.
- Task 3: the plan re-encodes the video and adds a poster. Lucas chose to skip Task 3 entirely: the original 14 MB video stays, with no poster, because he will record a new clip (the game has changed a lot since this one). ffmpeg stays installed. Task 4 keeps `poster` support in `ProjectCard` but Circle of the Elements has no `poster`, and Task 9 drops the under-3 MB check. Conservative: no (Lucas asked, answer: skip Task 3 entirely).
- Task 5: Lucas dropped the Experience section after seeing it built ("I don't want a resume like section in there. No experience in the portfolio"). The uncommitted Task 5 edits were reverted with `git restore`; nothing was committed. The Task 5 build entry below is from the reverted state. Task 7's `navLinks` drop the Experience entry. Conservative: no (Lucas's call).
- Task 5 (replacement): on Lucas's choice, deleted the unrendered `Experience` component, its export and import, the empty `experiences` and `technologies` arrays, and the `react-vertical-timeline-component` package. Own commit. Conservative: no (Lucas asked, answer: delete it).
- Task 7: Lucas dropped the hero's "Currently:" line; the character sheet keeps Class and Main skills only. Conservative: no (Lucas asked, answer: drop the line).
- Task 7, Step 3: the plan only adds `alt` to the social icons. Each icon was a `<li>` with an `onClick` calling `window.open`, which Task 9 checks the build for and which keyboard users cannot reach. Each became an `<a target="_blank" rel="noopener noreferrer">` around the `<img alt>`, keeping the white circle style. Conservative: yes.
- Task 7, Step 5: `grep -c` counts lines, and the `href` and link text share one line, so it reports 3. `grep -o | wc -l` gives the expected 4 occurrences. Conservative: yes.
- Task 8, Step 2: the plan used `git rm --cached` then a disk delete. Deleted the tracked `.DS_Store` files with plain `rm` so nothing is staged before Lucas approves the commit; `git add -A` stages the deletions with it. Conservative: yes.
- Task 8, Step 3: `.gitignore` had no trailing newline, so the append produced `dist.DS_Store`. Rewrote it as `node_modules`, `dist`, `.DS_Store`, one per line. Conservative: yes.
- Task 9, Step 2: `chrome --headless=new --screenshot` gave unusable shots: the 360px window was laid out wider than 360 and clipped, and scroll-triggered reveals had not run. Replaced it with a small CDP script in the scratchpad (`shoot.mjs`, `node --experimental-websocket`). It emulates each width, scrolls the page to trigger the reveals, measures `scrollWidth` against the viewport, and takes full-page screenshots. Conservative: yes.
- Task 9, Step 4: the under-3 MB video check is dropped with Task 3. Conservative: yes (follows Lucas's Task 3 answer).
- Readability check: Lucas approved `isAnchor` → `isInPageLink` (`LinkButton`) and the services boolean `bg` → `logoOnWhite` (`About.jsx`, `constants`, `plan.md`). `socialMediaLinks` keeps its string `bg` colour.
- Task 4: no `circleOfTheElementsPoster` import or `poster` field, since Task 3 was skipped. The commit message drops "a poster" from the media line. Conservative: yes.

## Verification

### Task 1
`yarn build`
```
dist/assets/circle-of-the-elements-c986ba11.mp4  14,446.59 kB
dist/assets/index-2fc68300.css                   22.18 kB │ gzip:   5.11 kB
dist/assets/index-28872117.js                    653.06 kB │ gzip: 201.77 kB
(!) Some chunks are larger than 500 kBs after minification.
✓ built in 24.19s
Done in 26.28s.
```

### Task 2
`yarn remove three @react-three/fiber @react-three/drei`
```
success Uninstalled packages.
Done in 6.48s.
```
`yarn build`
```
dist/assets/circle-of-the-elements-c986ba11.mp4  14,446.59 kB
dist/assets/index-328ac8b6.css                   21.97 kB │ gzip:  5.03 kB
dist/assets/index-9ad4ba91.js                    286.54 kB │ gzip: 96.53 kB
✓ built in 12.69s
Done in 13.58s.
```
`grep -rn "three\|canvas" src`
```
(no output, exit 1)
```

### Task 3
`scoop install ffmpeg`
```
'ffmpeg' (9.1) was installed successfully!
```
Encodes (`-vf scale=-2:720 -c:v libx264 -preset veryfast -crf N -an -movflags +faststart`), source 14,446.59 kB:
```
CRF 28: 4823505 bytes
CRF 30: 3751983 bytes
CRF 32: 2954545 bytes
```
CRF 32 used. Output 1394x720, 50.58 s.

### Task 4
`yarn build`
```
dist/assets/circle-of-the-elements-c986ba11.mp4  14,446.59 kB
dist/assets/index-27d48278.css                   22.65 kB │ gzip:  5.10 kB
dist/assets/index-15bca756.js                    286.40 kB │ gzip: 96.48 kB
✓ built in 19.30s
Done in 21.02s.
```
`grep -rn "source_code_link\|window.open\|description" src/components/Projects.jsx src/constants/index.js`
```
(no output, exit 1)
```

### Task 5
`yarn build`
```
dist/assets/index-11770ef2.css                   22.59 kB │ gzip:  5.08 kB
dist/assets/index-633b07fb.js                    290.85 kB │ gzip: 98.05 kB
✓ built in 9.19s
Done in 10.69s.
```
`grep -rn '"work"\|#work' src` (old section id has no remaining links)
```
(no output, exit 1)
```

### Task 5 (replacement: remove Experience)
`yarn remove react-vertical-timeline-component`
```
success Uninstalled packages.
Done in 7.69s.
```
`yarn build`
```
dist/assets/index-712f223b.css                   14.35 kB │ gzip:  3.90 kB
dist/assets/index-8269adfe.js                    277.17 kB │ gzip: 93.28 kB
✓ built in 8.87s
Done in 10.05s.
```
`grep -rn "Experience\|experiences\|technologies\|vertical-timeline" src package.json`
```
src/components/About.jsx:51: ... I aim to build experiences that feel responsive and polished.<br/><br/>
```
(About copy only; Task 6 replaces it.)

### Task 6
`yarn build`
```
dist/assets/index-712f223b.css                   14.35 kB │ gzip:  3.90 kB
dist/assets/index-7d6ed0e2.js                    282.25 kB │ gzip: 95.51 kB
✓ built in 14.45s
Done in 15.84s.
```

### Task 7
`yarn build`
```
dist/assets/index-e0697de5.css                   14.50 kB │ gzip:  3.93 kB
dist/assets/index-9887a216.js                    283.23 kB │ gzip: 95.75 kB
✓ built in 11.43s
Done in 12.43s.
```
`grep -rn "PM Me\|drive.google" src`
```
(no output, exit 1)
```
`grep -o "contactEmail" src/components/Contact.jsx | wc -l`
```
4
```
`grep -rn "window.open" src`
```
(no output, exit 1)
```
Built resume URL: `grep -o '.\{60\}Resume.pdf' dist/assets/*.js`
```
const mp=`${"/game-dev".replace(/\/$/,"")}/Resume.pdf
```

### Task 8
`yarn build`
```
dist/assets/index-c2bb090c.js                    283.23 kB │ gzip: 95.75 kB
✓ built in 11.32s
Done in 12.35s.
```
`git ls-files | grep -c DS_Store` runs after the commit; see the Task 8 commit entry.

### Task 8 (after commit)
`git ls-files | grep -c DS_Store`
```
0
```

### Task 9
`yarn build`
```
✓ built in 12.57s
Done in 13.62s.
```
`curl -s -o /dev/null -w "%{http_code} %{content_type}" http://localhost:4173/game-dev/Resume.pdf`
```
200 application/pdf
```
`curl ... http://localhost:4173/game-dev/herobg.png` and `grep -o 'url([^)]*herobg[^)]*)' dist/assets/*.css`
```
200 image/png
url(/game-dev/herobg.png)
```
The framework-claims row "hero-pattern gets the base path" is now verified.
`grep -c "window.open" dist/assets/*.js`
```
0
```
Built resume URL: `${"/game-dev".replace(/\/$/,"")}/Resume.pdf`, which resolves to `/game-dev/Resume.pdf`.
CDP overflow measurement:
```
m360 {"vw":360,"scrollWidth":360,"height":7085,"wide":[]}
d1440 {"vw":1440,"scrollWidth":1440,"height":5236,"wide":[]}
```
Screenshots seen (360 fold and full, 1440 full): the hero background is visible; the hero shows the name, subtitle, Class and Main skills, and Resume/Projects/Contact buttons; Projects shows both cards with media, role, summary, What I built, tag pills and Visit game on Kalyskah only; About Me shows four paragraphs and six tech cards; Contact shows the availability line, the email and the form. There are no stars, Perks, typewriter or Experience. Tag pills and buttons are readable at 360px. At 360px the hero accent line ends above the buttons; at 1440 it runs to the buttons.
Preview server stopped (PID 3004).

### Readability check
`grep -rn "isAnchor" src docs/grimoire/2026-11-29-recruiter-portfolio` finds nothing. The remaining `bg` matches are Tailwind classes and the `socialMediaLinks` colour.
`yarn build`
```
✓ built in 12.92s
Done in 14.02s.
```

## Asset read-backs

## Quiz
