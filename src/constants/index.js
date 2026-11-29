import {
  cpp,
  ue,
  circleOfTheElements,
  linkedin,
  github,
  resume,
  kalyskah,
} from "../assets";
import { GiMagicSwirl } from "react-icons/gi";
import { FaGamepad, FaNetworkWired, FaRobot, FaVial } from "react-icons/fa";
import { BsWindowStack } from "react-icons/bs";

/** The resume on Google Drive, opened by the hero's Resume button and the navbar's Resume icon. */
export const resumeUrl = "https://drive.google.com/file/d/19qVjtVNzd4MyF4X4TmWjJMCQ-CyZCZof/view?usp=sharing";

export const navLinks = [
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "about",
    title: "About",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

export const socialMediaLinks = [
  {
    icon: resume,
    link: resumeUrl,
    title: 'Resume',
  },
  {
    icon: linkedin,
    link: 'https://www.linkedin.com/in/lucas-rosssi/',
    title: 'LinkedIn',
    bg: 'white',
  },
  {
    icon: github,
    link: 'https://github.com/lucasRosssi/',
    title: 'GitHub',
  },
];

export const services = [
  { title: "Unreal Engine", logo: ue, logoOnWhite: true },
  { title: "C++", logo: cpp },
  { title: "Gameplay Ability System", icon: GiMagicSwirl },
  { title: "Multiplayer", icon: FaNetworkWired },
  { title: "AI", icon: FaRobot },
  { title: "UI", icon: BsWindowStack },
  { title: "Input", icon: FaGamepad },
  { title: "Automation Testing", icon: FaVial },
];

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
      { name: "AI", color: "blue-text-gradient" },
      { name: "UMG", color: "green-text-gradient" },
      { name: "Automation Testing", color: "pink-text-gradient" },
    ],
    video: circleOfTheElements,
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
