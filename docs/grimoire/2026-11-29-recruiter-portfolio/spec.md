# Recruiter portfolio design spec

Date: 2026-11-29. Status: awaiting review.

## Goal
Update the portfolio at `lucasRosssi.github.io/game-dev` so a recruiter or hiring manager screening a gameplay programmer finds the role, the best work, the experience, the resume and the contact details at a glance. The game theme stays as flavor (themed eyebrows, pixel font for the name and eyebrows) while plain words carry the meaning. Source: the handoff Lucas pasted on 2026-11-28, as narrowed by the decisions below.

## Non-goals
- No deploy. Lucas runs `yarn deploy` after review.
- No 3D anywhere, so no WebGL check or error boundary.
- No repo link or link flag for Circle of the Elements. Its itch.io demo link comes later as data.
- No Git tech card.
- No ESLint config. The `lint` script stays as it is, and lint is not a check for this work.
- No System breakdowns component. It gets built together with the first real breakdown content.
- No new resume PDF. Lucas replaces `public/Resume.pdf` himself.
- No removal of the unused template images in `src/assets/company/`.

## Decisions and reasons
| Decision | Reason |
|---|---|
| Remove all 3D code, the 3D model and the three.js packages | Nothing renders 3D since the 2026-11-28 work. Deleting it removes the blank-page risk and the bundle weight with no WebGL code to maintain. |
| Circle of the Elements gets `links: []` | The repo is private (checked with `gh`). Lucas will add an itch.io demo link in a few days. |
| Six tech cards, no Git | Lucas removed Git on 2026-11-28 and kept that call. |
| Install ffmpeg with `scoop install ffmpeg` | Not installed. Scoop is already on the machine. |
| Small commits on `main`, each message shown and approved before committing | Lucas's choice. CLAUDE.md requires the exact message first and a yes. |
| Lint skipped | Lucas's choice. |
| Breakdowns deferred | Lucas's choice: design the component against real content. |
| Extend existing components (approach A) | Reuses the section wrapper, timeline, cards and form. A rebuild would duplicate them. |
| `contactEmail` rather than `email` for the address constant | `Contact.jsx` already uses `email` for the sender's address in the form state and in `validateEmail`. |

## Existing code
- Reuses `src/hoc/SectionWrapper.jsx`: the reveal and anchor for every section, including Experience.
- Reuses `styles.sectionSubText` / `styles.sectionHeadText` in `src/styles.js` for the eyebrow and heading pair.
- Reuses `react-vertical-timeline-component` through `src/components/Experience.jsx`.
- Reuses `react-icons` (already a dependency) for the neutral experience icon and the tech glyphs.
- Reuses `react-tilt` in `src/components/About.jsx`.
- Reuses the EmailJS form in `src/components/Contact.jsx`.
- Reuses Poppins (global in `src/index.css`) as the body font, and Pixelify Sans (`.pixel-text`) for the name and eyebrows.
- Extends `ProjectCard` in `src/components/Projects.jsx`: new fields, no whole-card click, link buttons.
- Extends `ExperienceCard` in `src/components/Experience.jsx`: shared neutral icon in place of per-entry logos.
- Extends `ServiceCard` in `src/components/About.jsx`: renders `logo` (image) or `icon` (glyph).
- Extends `src/components/Hero.jsx`, `src/components/Navbar.jsx`, `src/components/Contact.jsx`, `src/constants/index.js`, `src/App.jsx`.
- New `src/components/LinkButton.jsx`. Searched `src/` for button and link components and for `<a` and `window.open` usage: there is no shared button component. The closest candidate is the form's submit button in `Contact.jsx`, which is a `<button>` inside a form, not a link. `LinkButton` copies its styling.

## Design

### Data (`src/constants/index.js`)
- `projects`, Circle of the Elements first. Fields: `name`, `role` (the full role line), `summary`, `contributions` (array of strings), `tags` (`{ name, color }`, colors from the existing gradient classes), `video` + `poster` or `image`, `mediaAlt`, `links` (`[{ label, url }]`). `description`, `team` and `source_code_link` are removed. Kalyskah: `links: [{ label: "Visit game", url: "https://www.kalyskah.com/" }]`.
- `experiences`, newest first: `title`, `company_name`, `date`, `points`. No `icon` or `iconBg`.
- `services`: `{ title, logo }` for Unreal Engine 5 (`ue`) and C++ (`cpp`). `{ title, icon }` with a `react-icons` component for Gameplay Ability System, Multiplayer, Behavior Trees and Automation Testing.
- `navLinks`: `projects` Projects, `experience` Experience, `about` About, `contact` Contact.
- `resumeUrl = \`${import.meta.env.BASE_URL}Resume.pdf\``. The plan verifies that `BASE_URL` ends with a slash for `base: "/game-dev"`, and adjusts the join if it does not. `socialMediaLinks` Resume entry uses it.
- `contactEmail` is a module constant in `src/components/Contact.jsx`, not in `constants`. It holds the address the EmailJS `to_email` already uses, and the Contact text, the `mailto:` link and `to_email` all read it. Only Contact uses the address.

### Components
Page order in `src/App.jsx`: Hero, Projects, Experience, About, Contact. Each section below the Hero shows its eyebrow in `sectionSubText` and its heading in `sectionHeadText`: Quest Log / Projects, Party History / Experience, Backstory / About Me, Join the Party / Contact. Section ids: `projects`, `experience`, `about`, `contact`.

- `LinkButton({ href, label })`: an `<a>` styled like the Send button with a visible focus ring. An href starting with `#` scrolls in place. Every other href, including the Resume PDF, opens in a new tab with `rel="noopener noreferrer"`.
- Hero: the name heading, the subtitle, three static character-sheet lines with labels in purple pixel font and values in Poppins, then three `LinkButton`s: Resume (`resumeUrl`), Projects (`#projects`), Contact (`#contact`). The purple accent line is sized to the block.
- `ProjectCard`: no `onClick`. It shows the media, then `name`, `role`, `summary`, a "What I built" heading with `contributions` as a list, `tags` as pills without `#`, and one `LinkButton` per `links` entry. There is no button row when `links` is empty. Video: `autoPlay muted loop playsInline preload="metadata" poster`, with `aria-label` from `mediaAlt`. Image: `alt` from `mediaAlt`, `loading="lazy"`. The remote Epic placeholder image is removed. The hover gradient border stays.
- `Experience`: heading pair, id `experience`, `FaBriefcase` icon (or the nearest briefcase glyph the plan verifies in the installed `react-icons`) on every entry.
- `About`: the four handoff paragraphs verbatim. `ServiceCard` renders `logo` as `<img alt={title}>` or `icon` as the glyph.
- `Contact`: heading pair, the availability line, the `mailto:` email, then the existing form. "PM Me" is removed.
- `Navbar`: plain labels, Resume icon to `resumeUrl`, `alt` on each social icon (its title).
- `src/index.css`: a `:focus-visible` outline for links, buttons and inputs. The `.canvas-loader` and spin keyframe rules are removed.

### Media
`scoop install ffmpeg`. Re-encode `src/assets/projects/circle-of-the-elements.mp4` in place with `-vf scale=-2:720 -c:v libx264 -preset veryfast -crf 28 -an -movflags +faststart`. If the result is over 3 MB, raise CRF in steps of 2 until it is under, and log the value. The poster is a gameplay frame (not the "Preparing Niagara Systems" loading text at the start), saved as `src/assets/projects/circle-of-the-elements-poster.jpg`. Lucas sees the frame before it is used.

### Cleanup
Delete `src/components/canvas/`, `src/components/Loader.jsx`, `src/components/Tech.jsx`, `public/desktop_pc/` and their exports in `src/components/index.js`. Run `yarn remove three @react-three/fiber @react-three/drei`. `git rm` every tracked `.DS_Store` and add `.DS_Store` to `.gitignore`.

### Error handling
The WebGL failure path is gone with the 3D. The form keeps its validation and error messages. An empty `links` array renders no buttons.

### Verification
- `yarn build` passes.
- `yarn preview` serves `/game-dev/`. Headless Chrome screenshots at 360px and 1440px.
- Checked: the Resume button and icon open the PDF under `/game-dev/`; the hero background loads under the base path; no card is clickable as a whole and every link opens what its label says; the email shows as text; the video is under 3 MB, has a poster and plays muted inline; no stars, Perks, typewriter or placeholder text appear.

### Commits (on `main`, each message approved first)
1. The 2026-11-28 simplify work and its notes. `commit-pr.md` is deleted after.
2. Remove 3D code and packages.
3. Re-encode the project video and add a poster.
4. Rewrite project cards and data.
5. Add the Experience section.
6. Rewrite About and the tech cards.
7. Update Hero, navbar and Contact.
8. Add focus styles and remove `.DS_Store` files.

### Copy (verbatim)

Hero:
```
Hi, I'm Lucas
Gameplay Programmer · Unreal Engine 5 (C++ & Blueprints)

Class: Gameplay Programmer
Main skills: Gameplay Ability System (GAS) · Multiplayer · Game AI · UI
Currently: Co-development on a shipped multiplayer title
```

About:
```
I've always loved games, and even more, what's going on behind the scenes: why a hit feels heavy, how an enemy decides what to do next, what makes a reward worth chasing. That curiosity is what moved me from software engineering into game development, and it's why I gravitate to gameplay systems, the code that decides how a game actually feels to play.

I also always had fun breaking games: finding the bug, the wall I could clip through or the ability combo nobody planned for, and then trying to work out why it happened. These days I'm on the other side, tracking those bugs down before players find them.

Circle of the Elements started from a practical idea. Roguelikes are a genre I love, and their tight gameplay loop is something one developer can build and close without a whole studio behind them. The project has grown a lot since that first loop.

The games I'd love to help build are the ones I keep coming back to as a player: RPGs, roguelikes, looter and hero shooters, co-op games, soulslikes (a more recent favorite), and open worlds that reward exploration with side quests worth doing, instead of a map full of chores.
```

Tech cards: Unreal Engine 5 · C++ · Gameplay Ability System · Multiplayer · Behavior Trees · Automation Testing

Experience:
```
Game Engineer · Blackbird Interactive (co-development, full-time) · Remote · Jul 2026 – Present
- Started delivering production work in week one, ramping up quickly in an established multiplayer codebase.
- Build and iterate on gameplay systems from prototype to production, adjusting them to design feedback.
- Implement and debug multiplayer features, including gameplay replication and online session flows.
- Resolve long-standing gameplay, networking and engine bugs in a shipped multi-platform multiplayer title.
- Maintain and integrate engine-level changes so the team can keep building without stalls.

Game Programmer · Big Moxi Games · Remote · Jul 2026 – Present
- Placed on external studios' Unreal Engine teams through co-development after client technical vetting.
- Ramp up in each client's codebase, tools and pipelines to deliver production gameplay and engine work.

Game Developer · Kalyskah (freelance, part-time) · Remote · Oct 2025 – Sep 2026
- Led the migration of a legacy combat system to GAS on a live commercial title.
- Rebuilt input on Enhanced Input with full rebinding and keyboard/mouse and gamepad support.
- Built modular UI for settings, HUD and gameplay feedback.
```
Mapping: `title` is the part before the first ` · `. `company_name` is the company with its parenthetical, plus ` · Remote`. `date` is the range.

Circle of the Elements:
- role: `Solo · Game Programmer & Designer · Unreal Engine 5 (C++ / Blueprints) · Aug 2025 – Present`
- summary: `Top-down roguelike where a druid fights goblins to free imprisoned elemental spirits, which join the druid as new elemental powers.`
- contributions:
  - Designed a GAS ability modifier engine where 50+ rune Data Assets modify 59 Gameplay Tag-keyed stats.
  - Implemented 15+ elemental status effects as Gameplay Effects, with Behavior Tree AI for 7 enemy types.
  - Wrote 170+ C++ automation tests covering combat, encounter generation, perks, shop and save data.
  - Developed UMG rune loadout, shop and reward screens with drag and drop and full gamepad navigation.
  - Implemented object pooling for projectiles to remove per-shot spawn and destroy cost in projectile-heavy fights.
- tags: Unreal Engine · C++ · Blueprints · GAS · Game AI · UMG · Automation Testing
- links: none

Kalyskah:
- role: `Freelance Game Developer · Multidisciplinary team · Unreal Engine 5 · Oct 2025 – Sep 2026`
- summary: `Dark fantasy action RPG where you play as an ancient vampire queen, with real-time combat and a world of quests and moral choices.`
- contributions:
  - Led the migration of a legacy combat system to Unreal Engine's Gameplay Ability System (GAS).
  - Rebuilt input on Enhanced Input with full rebinding and keyboard/mouse and gamepad support.
  - Built modular UI for settings, HUD and gameplay feedback.
- tags: Unreal Engine · C++ · Blueprints · GAS · UI · Input
- links: Visit game → https://www.kalyskah.com/

Contact:
```
Join the Party
Contact
Open to Gameplay Programmer and Gameplay Engineer roles (remote).
lucasrm.dev@gmail.com
```

## Open points
- Tech glyphs. Default: Gameplay Ability System `GiMagicSwirl`, Multiplayer `FaNetworkWired`, Behavior Trees `FaSitemap`, Automation Testing `FaVial`, each verified to exist in the installed `react-icons` during planning. The nearest existing glyph is used if one is missing.
- `mediaAlt` text. Default: Circle of the Elements `Circle of the Elements gameplay footage`. Kalyskah `Kalyskah emblem: a white bat-winged crest on black`.
- Tag pill style. Default: a rounded border pill (`border border-secondary/30 rounded-full px-3 py-1`) keeping each tag's gradient text color.
- Hero background under the base path. Default: if `yarn preview` shows it missing, point the Tailwind `hero-pattern` URL at the base path.
- Lead copy for the Projects, Experience and About sections. Default: none. Each section starts with its heading pair.
