import type { Project } from "./types";

export const projects: Project[] = [
  {
    fullName: "InnovaTxch/myCondo",
    title: "myCondo",
    summary:
      "A Flutter/Dart housing management app for organizing condo or boarding-house workflows with a practical mobile-first interface.",
    highlights: [
      "Largest public contribution footprint across the organization repositories.",
      "Published with a live GitHub Pages build for quick inspection.",
      "Uses Dart and Flutter patterns that connect with the mobile app work shown elsewhere.",
    ],
    tags: ["Flutter", "Dart", "Mobile App", "Organization Work"],
    role: "Organization project and mobile app implementation",
    featured: true,
  },
  {
    fullName: "TheAmazingTurtle/RoomKeeper",
    title: "RoomKeeper",
    summary:
      "An Android-first Flutter app for keeping a local, practical record of a boarding house room, from belongings and food stock to laundry and utility payments.",
    highlights: [
      "Local-first architecture with Drift, SQLite, Riverpod, GoRouter, and Material 3 UI.",
      "Inventory, food stock, laundry counters, payment logs, and optional reminder workflows.",
      "Tested repository, reminder, and dashboard behavior with Flutter analysis and widget coverage.",
    ],
    tags: ["Flutter", "Dart", "SQLite", "Riverpod"],
    role: "Mobile app product and implementation",
    featured: true,
  },
  {
    fullName: "TheAmazingTurtle/knight-s-assistant",
    title: "Knight's Assistant",
    summary:
      "A portrait-first Godot RPG MVP where a knight battles through staged encounters while a porter collects loot, sells materials, and helps the party push toward boss checkpoints.",
    highlights: [
      "Stage combat with boss checkpoints, carried-forward health, parallax travel, and visible attack feedback.",
      "Upgrade economy covering knight damage, health, speed, regen, multipliers, porter healing, and power-ups.",
      "Autosaved progression, inventory locks, selling, bag limits, and GitHub Pages web export.",
    ],
    tags: ["Godot", "GDScript", "Game Design", "Mobile Viewport"],
    role: "Game concept, direction, and MVP collaboration",
    liveUrl: "https://theamazingturtle.github.io/knight-s-assistant/",
    featured: true,
  },
  {
    fullName: "Blue-Shell-Studios/The-Big-Crunch",
    title: "The Big Crunch",
    summary:
      "A Godot game project from Blue Shell Studios with a public web build, showing team-based game development and export-ready delivery.",
    highlights: [
      "Organization game project with a substantial public contribution footprint.",
      "Published through GitHub Pages for immediate browser access.",
      "Uses Godot and GDScript alongside other collaborative game repositories.",
    ],
    tags: ["Godot", "GDScript", "Game Development", "Organization Work"],
    role: "Organization game development",
    featured: true,
  },
  {
    fullName: "GitlogStudios/126-final-project",
    title: "Gitlog Gourmet",
    summary:
      "A published web project from Gitlog Studios with a live deployment, built as a collaborative final project.",
    highlights: [
      "Live deployment makes the project easy to review from the portfolio.",
      "Collaborative organization work with multiple public contributors.",
      "Shows frontend implementation and delivery outside solo repositories.",
    ],
    tags: ["Web", "CSS", "Team Project", "Live Site"],
    role: "Organization web project",
    featured: true,
  },
  {
    fullName: "TheAmazingTurtle/Dodge-a-Bit",
    title: "Dodge-a-Bit",
    summary:
      "A 2D logic arcade game that turns binary values and bitwise operations into fast survival play, asking players to read falling 8-bit blocks under pressure.",
    highlights: [
      "Gameplay built around bitwise results, safe zones, movement, dashing, time pressure, and three lives.",
      "Difficulty escalates by reducing delay and increasing the pace of binary operators.",
      "Published as a playable web build through GitHub Pages.",
    ],
    tags: ["C++", "Game Programming", "Binary Logic", "Web Build"],
    role: "Game design and implementation",
    liveUrl: "https://theamazingturtle.github.io/Dodge-a-Bit/",
    featured: true,
  },
];

export const skillGroups = [
  {
    title: "Game Systems",
    items: ["Godot", "GDScript", "C++", "Canvas UI", "Game loops", "Progression design"],
  },
  {
    title: "Web Frontend",
    items: ["React", "TypeScript", "Vite", "Responsive CSS", "GitHub Pages"],
  },
  {
    title: "Mobile Apps",
    items: ["Flutter", "Dart", "Material 3", "Riverpod", "GoRouter"],
  },
  {
    title: "Local Data",
    items: ["SQLite", "Drift", "Local notifications", "Offline-first workflows"],
  },
];
