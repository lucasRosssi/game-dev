# Recruiter portfolio implementation plan

**Spec:** docs/grimoire/2026-11-29-recruiter-portfolio/spec.md
**Mode:** in-session
**Recommended model for implement:** Opus 5.5, medium (set by the skill)

## Global constraints
- Repo `D:\Projects\game-dev`, branch `main`. Every commit message is shown to Lucas in full and committed only after his yes. No attribution trailers.
- No deploy, no ESLint config, no lint check.
- Copy is verbatim from the spec's "Copy (verbatim)" section.
- Verification for every task: `yarn build` must end with `✓ built in`.

## File map
| Path | Responsibility |
|---|---|
| `src/constants/index.js` | Site content: projects, experiences, services, nav links, social links, `resumeUrl` |
| `src/assets/index.js` | Asset imports and exports |
| `src/components/LinkButton.jsx` | New: a link styled as a button |
| `src/components/Projects.jsx` | Projects section and `ProjectCard` |
| `src/components/Experience.jsx` | Experience timeline |
| `src/components/About.jsx` | About text and tech cards |
| `src/components/Hero.jsx` | Hero character sheet and buttons |
| `src/components/Contact.jsx` | Contact text, `contactEmail`, form |
| `src/components/Navbar.jsx` | Navigation and social icons |
| `src/components/index.js` | Component exports |
| `src/App.jsx` | Section order |
| `src/index.css` | Global styles, focus outline |
| `.gitignore` | Ignores |

## Framework claims
| Claim | Source |
|---|---|
| `import.meta.env.BASE_URL` is `/game-dev` with no trailing slash for `base: "/game-dev"` | Vite 4.5.5 `resolveBaseUrl`, `node_modules/vite/dist/node/chunks/dep-b2890f90.js:66111-66131` (no slash added) and `:65955` (`BASE_URL = resolvedBase`) |
| `GiMagicSwirl`, `FaNetworkWired`, `FaSitemap`, `FaVial`, `FaBriefcase` exist | react-icons 4.12.0 `gi/index.d.ts`, `fa/index.d.ts` |
| Tailwind `hero-pattern` `url(/herobg.png)` gets the base path in the build | unverified; checked in Task 9 |

---

### Task 1: Commit the 2026-11-28 simplify work
**Files:** none changed. Commits the existing working-tree changes and `docs/grimoire/2026-11-28-simplify-portfolio/notes.md`.
**Depends on:** none
**Size:** normal
**Interfaces:** none
**Reuses:** Reuses the message in `docs/grimoire/2026-11-28-simplify-portfolio/commit-pr.md`

- [x] Step 1: Delete `docs/grimoire/2026-11-28-simplify-portfolio/commit-pr.md` after copying its message.
- [x] Step 2: Verify: `yarn build`  Expected: `✓ built in`.
- [x] Step 3: Show Lucas the message and wait for yes:
  ```
  Simplify portfolio hero, skills and contact sections

  - Remove the Skill Tree and Perks lines from the hero and shorten its accent line
  - Move Circle of the Elements to the top of the Quest Log and drop its repo link
  - Remove the JavaScript and Git cards from Backstory
  - Remove the Earth globe and starfield from Join the Party and center the contact form
  - Delete the unused globe and starfield components, the globe model, the JavaScript and Git icons, and the typewriter-effect and maath packages
  - Reveal sections as soon as any part is on screen so the Quest Log shows on first load
  ```
- [x] Step 4: `git add -A -- src public package.json yarn.lock docs/grimoire/2026-11-28-simplify-portfolio` then `git commit -F <tempfile>`, then `git log -1 --format=%B`.

---

### Task 2: Remove 3D code and packages
**Files:** Delete `src/components/canvas/` (Ball.jsx, Computers.jsx, index.js), `src/components/Loader.jsx`, `src/components/Tech.jsx`, `public/desktop_pc/`. Modify `src/components/index.js`, `src/App.jsx:3`, `src/index.css` (`.canvas-loader` and `@keyframes spin` rules), `package.json`, `yarn.lock`.
**Depends on:** 1
**Size:** normal
**Interfaces:** Produces: `src/components/index.js` exports `Hero, Navbar, About, Experience, Projects, Contact` only.
**Reuses:** nothing new

- [x] Step 1: `git rm -r src/components/canvas src/components/Loader.jsx src/components/Tech.jsx public/desktop_pc`.
- [x] Step 2: Replace `src/components/index.js` with:
  ```js
  import Hero from "./Hero";
  import Navbar from "./Navbar";
  import About from "./About";
  import Experience from "./Experience";
  import Projects from "./Projects";
  import Contact from "./Contact";

  export { Hero, Navbar, About, Experience, Projects, Contact };
  ```
- [x] Step 3: In `src/App.jsx`, change the import to `import { About, Contact, Experience, Hero, Navbar, Projects } from './components';`.
- [x] Step 4: In `src/index.css`, delete the `.canvas-loader` rule and the `@keyframes spin` block above it.
- [x] Step 5: `yarn remove three @react-three/fiber @react-three/drei`.
- [x] Step 6: Verify: `yarn build` and `grep -rn "three\|canvas" src`  Expected: `✓ built in`. No grep matches.
- [x] Step 7: Show message, wait for yes, commit:
  ```
  Remove unused 3D code and three.js packages

  - Delete the unused Ball and Computers canvases, the canvas loader and the Tech component
  - Delete the desktop PC model from public
  - Remove three, @react-three/fiber and @react-three/drei
  ```

---

### Task 3: Re-encode the project video and add a poster
**Skipped** on Lucas's call; see notes.md Deviations.
**Files:** Modify `src/assets/projects/circle-of-the-elements.mp4`. Create `src/assets/projects/circle-of-the-elements-poster.jpg`. Modify `src/assets/index.js`.
**Depends on:** 2
**Size:** normal
**Interfaces:** Produces: `circleOfTheElementsPoster` exported from `src/assets/index.js`.
**Reuses:** ffmpeg (installed by Scoop). New poster file, nothing to reuse.

- [ ] Step 1: `scoop install ffmpeg`.
- [ ] Step 2: `ffmpeg -i src/assets/projects/circle-of-the-elements.mp4 -vf scale=-2:720 -c:v libx264 -preset veryfast -crf 28 -an -movflags +faststart <scratchpad>/coe-720.mp4`. If it is over 3 MB (3,145,728 bytes), repeat with CRF 30, 32 and so on until it fits. Log the CRF in notes.
- [ ] Step 3: Export candidate frames at 5 s, 10 s, 15 s and 20 s to the scratchpad (`ffmpeg -ss <t> -i coe-720.mp4 -frames:v 1 -q:v 3 frame-<t>.jpg`). Look at each and pick one with gameplay, not loading text. Show Lucas the pick before using it.
- [ ] Step 4: Copy `coe-720.mp4` over `src/assets/projects/circle-of-the-elements.mp4`, and the chosen frame to `src/assets/projects/circle-of-the-elements-poster.jpg`.
- [ ] Step 5: In `src/assets/index.js`, add `import circleOfTheElementsPoster from "./projects/circle-of-the-elements-poster.jpg";` under the video import, and `circleOfTheElementsPoster,` to the export list after `circleOfTheElements,`.
- [ ] Step 6: Verify: `ls -l src/assets/projects` and `yarn build`  Expected: mp4 under 3,145,728 bytes, the poster exists, `✓ built in`.
- [ ] Step 7: Show message, wait for yes, commit:
  ```
  Re-encode the Circle of the Elements video and add a poster

  - Re-encode the project video to 720p H.264 without audio, from 14 MB to under 3 MB
  - Add a gameplay frame as the video poster
  ```

---

### Task 4: Rewrite the project cards and data
**Files:** Create `src/components/LinkButton.jsx`. Modify `src/components/Projects.jsx`, `src/constants/index.js` (`projects`).
**Depends on:** 3
**Size:** normal
**Interfaces:** Consumes: `circleOfTheElementsPoster`. Produces: `LinkButton({ href: string, label: string })`, default export of `src/components/LinkButton.jsx`. Project shape `{ name, role, summary, contributions: string[], tags: { name, color }[], video?, poster?, image?, mediaAlt, links: { label, url }[] }`.
**Reuses:** Extends `ProjectCard` in `src/components/Projects.jsx`. `LinkButton` is new: searched `src/` for button and link components, `<a` and `window.open`. The closest is the Send `<button>` in `Contact.jsx`, rejected because it is a form submit, not a link. `LinkButton` copies its classes.

- [x] Step 1: Create `src/components/LinkButton.jsx`:
  ```jsx
  /** A link styled as a button. An href starting with "#" scrolls in place; any other href opens in a new tab. */
  const LinkButton = ({ href, label }) => {
    const isInPageLink = href.startsWith("#");

    return (
      <a
        href={href}
        target={isInPageLink ? undefined : "_blank"}
        rel={isInPageLink ? undefined : "noopener noreferrer"}
        className="inline-block bg-tertiary py-3 px-8 rounded-xl text-white font-bold shadow-md shadow-primary hover:bg-[#915EFF] transition-colors"
      >
        {label}
      </a>
    );
  };

  export default LinkButton;
  ```
- [x] Step 2: In `src/constants/index.js`, add `circleOfTheElementsPoster` to the assets import. Replace `projects` with:
  ```js
  export const projects = [
    {
      name: "Circle of the Elements",
      role: "Solo · Game Programmer & Designer · Unreal Engine 5 (C++ / Blueprints) · Aug 2025 – Present",
      summary: "Top-down roguelike where a druid fights goblins to free imprisoned elemental spirits, which join the druid as new elemental powers.",
      contributions: [
        "Designed a GAS ability modifier engine where 50+ rune Data Assets modify 59 Gameplay Tag-keyed stats.",
        "Implemented 15+ elemental status effects as Gameplay Effects, with Behavior Tree AI for 7 enemy types.",
        "Wrote 170+ C++ automation tests covering combat, encounter generation, perks, shop and save data.",
        "Developed UMG rune loadout, shop and reward screens with drag and drop and full gamepad navigation.",
        "Implemented object pooling for projectiles to remove per-shot spawn and destroy cost in projectile-heavy fights.",
      ],
      tags: [
        { name: "Unreal Engine", color: "blue-text-gradient" },
        { name: "C++", color: "green-text-gradient" },
        { name: "Blueprints", color: "pink-text-gradient" },
        { name: "GAS", color: "orange-text-gradient" },
        { name: "Game AI", color: "blue-text-gradient" },
        { name: "UMG", color: "green-text-gradient" },
        { name: "Automation Testing", color: "pink-text-gradient" },
      ],
      video: circleOfTheElements,
      poster: circleOfTheElementsPoster,
      mediaAlt: "Circle of the Elements gameplay footage",
      links: [],
    },
    {
      name: "Kalyskah",
      role: "Freelance Game Developer · Multidisciplinary team · Unreal Engine 5 · Oct 2025 – Sep 2026",
      summary: "Dark fantasy action RPG where you play as an ancient vampire queen, with real-time combat and a world of quests and moral choices.",
      contributions: [
        "Led the migration of a legacy combat system to Unreal Engine's Gameplay Ability System (GAS).",
        "Rebuilt input on Enhanced Input with full rebinding and keyboard/mouse and gamepad support.",
        "Built modular UI for settings, HUD and gameplay feedback.",
      ],
      tags: [
        { name: "Unreal Engine", color: "blue-text-gradient" },
        { name: "C++", color: "green-text-gradient" },
        { name: "Blueprints", color: "pink-text-gradient" },
        { name: "GAS", color: "orange-text-gradient" },
        { name: "UI", color: "blue-text-gradient" },
        { name: "Input", color: "green-text-gradient" },
      ],
      image: kalyskah,
      mediaAlt: "Kalyskah emblem: a white bat-winged crest on black",
      links: [{ label: "Visit game", url: "https://www.kalyskah.com/" }],
    },
  ];
  ```
- [x] Step 3: In `src/components/Projects.jsx`, import `LinkButton from "./LinkButton"` and replace `ProjectCard` with:
  ```jsx
  const ProjectCard = ({ name, role, summary, contributions, tags, image, video, poster, mediaAlt, links }) => (
    <motion.div className="w-full" variants={fadeIn("up", "spring")}>
      <div className="gradient-border bg-tertiary p-5 rounded-2xl w-full">
        {image && (
          <img src={image} alt={mediaAlt} loading="lazy" className="w-full max-h-[570px] object-contain rounded-2xl bg-black" />
        )}
        {video && (
          <video
            src={video}
            poster={poster}
            aria-label={mediaAlt}
            className="w-full max-h-[570px] object-contain rounded-2xl"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            disablePictureInPicture
          />
        )}
        <h3 className="mt-5 text-white font-bold text-[24px]">{name}</h3>
        <p className="mt-1 text-white-100 text-[15px]">{role}</p>
        <p className="mt-3 text-secondary text-[15px]">{summary}</p>
        <h4 className="mt-5 text-white font-semibold">What I built</h4>
        <ul className="mt-2 ml-5 list-disc space-y-1 text-secondary text-[14px]">
          {contributions.map((contribution) => (
            <li key={contribution}>{contribution}</li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag.name} className="border border-secondary/30 rounded-full px-3 py-1 text-[13px]">
              <span className={tag.color}>{tag.name}</span>
            </span>
          ))}
        </div>
        {links.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-3">
            {links.map((link) => (
              <LinkButton key={link.url} href={link.url} label={link.label} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
  ```
- [x] Step 4: In `Projects`, change the heading pair to `Quest Log` (sectionSubText) and `Projects` (sectionHeadText).
- [x] Step 5: Verify: `yarn build` and `grep -rn "source_code_link\|window.open\|description" src/components/Projects.jsx src/constants/index.js`  Expected: `✓ built in`. No grep matches.
- [x] Step 6: Show message, wait for yes, commit:
  ```
  Rewrite project cards for recruiters

  - Give each project a role line, a summary, a "What I built" list and tag pills
  - Replace the clickable card with explicit link buttons, shown only when a link exists
  - Add a shared link button component
  - Add alt text, a poster and lazy loading to project media
  - Rename the section heading to Projects under the Quest Log eyebrow
  ```

---

### Task 5: Add the Experience section
**Dropped** on Lucas's call after it was built and reverted; see notes.md Deviations.
**Files:** Modify `src/components/Experience.jsx`, `src/constants/index.js` (`experiences`), `src/App.jsx`.
**Depends on:** 4
**Size:** normal
**Interfaces:** Produces: experience shape `{ title, company_name, date, points: string[] }`. Section id `experience`.
**Reuses:** Extends `ExperienceCard` in `src/components/Experience.jsx`. Reuses `VerticalTimeline` from `react-vertical-timeline-component`, `FaBriefcase` from `react-icons/fa`, and `SectionWrapper`.

- [x] Step 1: Replace `experiences` in `src/constants/index.js` with the three entries from the spec's Experience copy, mapped as the spec says. For example, the first one is `{ title: "Game Engineer", company_name: "Blackbird Interactive (co-development, full-time) · Remote", date: "Jul 2026 – Present", points: [<five bullets verbatim>] }`. The second is `{ title: "Game Programmer", company_name: "Big Moxi Games · Remote", date: "Jul 2026 – Present", ... }`. The third is `{ title: "Game Developer", company_name: "Kalyskah (freelance, part-time) · Remote", date: "Oct 2025 – Sep 2026", ... }`.
- [x] Step 2: In `Experience.jsx`, import `{ FaBriefcase } from "react-icons/fa"`. Set `iconStyle={{ background: "#915EFF", color: "#fff" }}` and `icon={<FaBriefcase aria-hidden="true" />}`, removing the `<img>` icon block.
- [x] Step 3: Replace the heading block with `<p className={styles.sectionSubText}>Party History</p>` and `<h2 className={styles.sectionHeadText}>Experience</h2>`, left-aligned like the other sections. Change the wrapper to `SectionWrapper(Experience, "experience")`.
- [x] Step 4: In `src/App.jsx`, render `<Experience />` between `<Projects />` and `<About />`.
- [x] Step 5: Verify: `yarn build`  Expected: `✓ built in`.
- [x] Step 6: Show message, wait for yes, commit:
  ```
  Add the Experience section

  - Fill the experience timeline with Blackbird Interactive, Big Moxi Games and Kalyskah
  - Use a neutral briefcase icon in place of company logos
  - Show the section between Projects and About under the Party History eyebrow
  ```

---

### Task 6: Rewrite About and the tech cards
**Files:** Modify `src/components/About.jsx`, `src/constants/index.js` (`services`).
**Depends on:** 5
**Size:** normal
**Interfaces:** Produces: service shape `{ title, logo?, icon?, logoOnWhite? }`. `logo` is an image src, `icon` a react-icons component, and `logoOnWhite` keeps the white circle behind the UE logo.
**Reuses:** Extends `ServiceCard` in `src/components/About.jsx`. Reuses `GiMagicSwirl` (`react-icons/gi`) and `FaNetworkWired`, `FaSitemap`, `FaVial` (`react-icons/fa`).

- [x] Step 1: In `src/constants/index.js`, import `{ GiMagicSwirl } from "react-icons/gi"` and `{ FaNetworkWired, FaSitemap, FaVial } from "react-icons/fa"`. Replace `services` with:
  ```js
  export const services = [
    { title: "Unreal Engine 5", logo: ue, logoOnWhite: true },
    { title: "C++", logo: cpp },
    { title: "Gameplay Ability System", icon: GiMagicSwirl },
    { title: "Multiplayer", icon: FaNetworkWired },
    { title: "Behavior Trees", icon: FaSitemap },
    { title: "Automation Testing", icon: FaVial },
  ];
  ```
- [x] Step 2: In `About.jsx`, change `ServiceCard` to take `{ index, title, logo, icon: Icon, logoOnWhite }`. Render `logo` as `<img src={logo} alt={title} …>` in the existing image markup (white circle when `logoOnWhite`). Otherwise render `<Icon aria-hidden="true" className="w-16 h-16 text-white" />`.
- [x] Step 3: Replace the heading pair with `Backstory` (sectionSubText) and `About Me` (sectionHeadText).
- [x] Step 4: Replace the paragraph body with the spec's four About paragraphs verbatim, separated by `<br/><br/>` as today.
- [x] Step 5: Verify: `yarn build`  Expected: `✓ built in`.
- [x] Step 6: Show message, wait for yes, commit:
  ```
  Rewrite About and the tech cards

  - Replace the About text with the new backstory under an About Me heading
  - List Unreal Engine 5, C++, GAS, Multiplayer, Behavior Trees and Automation Testing as tech cards
  - Use official logos for Unreal Engine and C++ and neutral icons for the rest
  ```

---

### Task 7: Update the Hero, navbar and Contact
**Files:** Modify `src/components/Hero.jsx`, `src/components/Navbar.jsx`, `src/components/Contact.jsx`, `src/constants/index.js` (`navLinks`, `socialMediaLinks`, new `resumeUrl`).
**Depends on:** 6
**Size:** normal
**Interfaces:** Consumes: `LinkButton`. Produces: `resumeUrl: string` exported from `src/constants/index.js`, and `contactEmail: string` as a module constant in `src/components/Contact.jsx`.
**Reuses:** Reuses `LinkButton`, `styles.heroHeadText`/`heroSubText`, the Contact form, and the address already in Contact's EmailJS `to_email`.

- [x] Step 1: In `src/constants/index.js`, add the constant below. Point the Resume entry of `socialMediaLinks` at `resumeUrl`. Set `navLinks` to `projects`/Projects, `experience`/Experience, `about`/About, `contact`/Contact.
  ```js
  /** The resume PDF in public/, under the GitHub Pages base path. */
  export const resumeUrl = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/Resume.pdf`;
  ```
- [x] Step 2: Replace the inner text column of `Hero.jsx` with the heading, then `<p className={`${styles.heroSubText} mt-2`}>Gameplay Programmer · Unreal Engine 5 (C++ &amp; Blueprints)</p>`. Then a `<dl className="mt-6 space-y-1 text-white-100">` of three rows. Each row is a `<div className="flex flex-wrap gap-x-2">` with `<dt className="pixel-text text-[#915EFF]">Class:</dt><dd>Gameplay Programmer</dd>`, and the same for "Main skills:" and "Currently:" using the spec values. Then `<div className="mt-8 flex flex-wrap gap-3">` with `LinkButton`s Resume (`resumeUrl`), Projects (`#projects`) and Contact (`#contact`). Change the accent line to `sm:h-80 h-64`.
- [x] Step 3: In `Navbar.jsx`, add `alt={social.title}` to each social `<img>`.
- [x] Step 4: In `Contact.jsx`, add above `InputField` a module constant `contactEmail` with a declaration comment `/** The address shown in Contact and the recipient of the contact form. */`. Its value is the string currently passed as `to_email`. Set `to_email: contactEmail`. Replace "PM Me" with `Contact`. Under the heading, add `<p className="mt-4 text-secondary">Open to Gameplay Programmer and Gameplay Engineer roles (remote).</p>` and `<a href={`mailto:${contactEmail}`} className="mt-2 inline-block text-white underline">{contactEmail}</a>`.
- [x] Step 5: Verify: `yarn build`, `grep -rn "PM Me\|drive.google" src` and `grep -c "contactEmail" src/components/Contact.jsx`  Expected: `✓ built in`. No match for the first grep. `4` for the second (declaration, `to_email`, `href`, text).
- [x] Step 6: Show message, wait for yes, commit:
  ```
  Update the hero, navigation and contact for recruiters

  - Show the role and a static character sheet in the hero, with Resume, Projects and Contact buttons
  - Use plain navigation labels: Projects, Experience, About, Contact
  - Point the Resume link at the PDF served with the site
  - Show the email address in Contact and rename the heading from PM Me to Contact
  - Add alt text to the social icons
  ```

---

### Task 8: Focus styles and .DS_Store cleanup
**Files:** Modify `src/index.css`, `.gitignore`. Delete every tracked `.DS_Store`.
**Depends on:** 7
**Size:** normal
**Interfaces:** none
**Reuses:** nothing new

- [x] Step 1: Append to `src/index.css`:
  ```css
  a:focus-visible,
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid #915eff;
    outline-offset: 3px;
  }
  ```
- [x] Step 2: `git ls-files | grep DS_Store | xargs git rm --cached`, then delete those files from disk.
- [x] Step 3: Append `.DS_Store` to `.gitignore`.
- [x] Step 4: Verify: `yarn build` and `git ls-files | grep -c DS_Store`  Expected: `✓ built in`, `0`.
- [x] Step 5: Show message, wait for yes, commit (include the spec, plan and notes in `docs/grimoire/2026-11-29-recruiter-portfolio/`):
  ```
  Add visible focus styles and stop tracking .DS_Store files

  - Outline focused links, buttons and inputs
  - Remove committed .DS_Store files and ignore them
  - Add the design spec, plan and notes for the recruiter update
  ```

---

### Task 9: Final verification in yarn preview
**Files:** none, unless a check fails.
**Depends on:** 8
**Size:** normal
**Interfaces:** none
**Reuses:** the headless Chrome screenshot approach from 2026-11-28

- [x] Step 1: `yarn build`, then `yarn preview --port 4173 --strictPort` in the background.
- [x] Step 2: Headless Chrome screenshots of `http://localhost:4173/game-dev/` at 360×800 (tall window for the full page) and 1440×900, plus 1440 full-height. Check: the hero background is visible, all sections render, no stars, Perks or typewriter, the email is visible, tag pills and buttons are readable at 360px, and nothing overflows horizontally.
- [x] Step 3: `curl -s -o /dev/null -w "%{http_code} %{content_type}" http://localhost:4173/game-dev/Resume.pdf`  Expected: `200 application/pdf`. Confirm the built JS contains `/game-dev/Resume.pdf`.
- [x] Step 4: Confirm that `dist/assets/circle-of-the-elements-*.mp4` is under 3 MB, and that the built JS has no `window.open`.
- [x] Step 5: Stop the preview server. If a check failed, fix it, re-run the failing check, and commit the fix with a message shown first. Log the fix as a deviation.

---

## Mode recommendation
In-session: the tasks are sequential, share `src/constants/index.js`, and are copy and style sensitive.
