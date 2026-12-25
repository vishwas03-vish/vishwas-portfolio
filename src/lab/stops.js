import * as THREE from "three";
import { caseStudies, moreProjects, profile } from "../data.js";

const cs = Object.fromEntries(caseStudies.map((c) => [c.id, c]));
const bot = moreProjects.find((p) => p.id === "autonomous-trading-bot");
const note = (c, key) => c?.notes?.find(([k]) => k === key)?.[1];

// The lab is laid out along a path. Stop 0 is the entrance, where the
// name floats; the rest are stations with a sculpture on a pedestal.
// `at` is the station's floor position, `face` the direction the viewer
// stands in, as an angle around the y axis (0 = towards +z).
export const STOPS = [
  {
    id: "entrance",
    label: "Entrance",
    at: [0, 0, 0],
    face: 0,
  },
  {
    id: "track-nes",
    label: "track NES",
    shape: "pinAndRoute",
    at: [-6.5, 0, -10],
    face: 0.5,
    kicker: [note(cs["track-nes"], "Role"), "Pre-launch, January 2027"],
    title: cs["track-nes"].name,
    text: "Live bus tracking for the NES school and college buses, so parents know where their child's bus is and when it will arrive.",
    facts: [
      ["For", "NPS school and JNNCE college"],
      ["Built with", note(cs["track-nes"], "Built with")],
    ],
    panel: "track-nes",
  },
  {
    id: "ghost-data-audit-agent",
    label: "Ghost Data Audit Agent",
    shape: "database",
    at: [6.5, 0, -18],
    face: -0.5,
    kicker: ["HackerRank Orchestrate 2026", "24-hour hackathon"],
    title: cs["ghost-data-audit-agent"].name,
    text: "An agent that checks whether deleted customer data is really gone from databases, logs, PDFs and screenshots.",
    facts: [
      ["Result", "100% status accuracy and 96.2% step-level F1 on 20 adversarial tests"],
      ["Cost", "About $0.08 a run"],
    ],
    panel: "ghost-data-audit-agent",
  },
  {
    id: "autonomous-trading-bot",
    label: "Trading Bot",
    shape: "candles",
    at: [-6.5, 0, -26],
    face: 0.5,
    kicker: [bot.meta],
    title: bot.name,
    text: "An explainable bot that reads a live Kafka stream of prices and news and places its own orders.",
    facts: [
      ["Result", "+107.9% against the market's +81.5% on 40 unseen stocks"],
      ["Built with", bot.stack],
    ],
    panel: "autonomous-trading-bot",
  },
  {
    id: "v-mitra",
    label: "V-M.I.T.R.A",
    shape: "robot",
    at: [6.5, 0, -34],
    face: -0.5,
    kicker: [note(cs["v-mitra"], "Role")],
    title: cs["v-mitra"].name,
    text: "A virtual robotics lab: students run ROS 2 experiments in the browser, with a guided procedure and an AI tutor.",
    facts: [
      ["Experiments", "SLAM, navigation, obstacle avoidance, LiDAR, TurtleBot"],
      ["Built with", "ROS 2 Jazzy, Gazebo, React, FastAPI, Docker"],
    ],
    panel: "v-mitra",
  },
  {
    id: "about",
    label: "About and contact",
    shape: "globe",
    at: [0, 0, -43],
    face: 0,
    kicker: [profile.location],
    title: "About and contact",
    text: profile.availability,
    facts: [],
    panel: "about",
  },
];

const UP = new THREE.Vector3(0, 1, 0);

// Where the camera sits and looks for each stop, where the robot parks,
// and the path the robot drives along.
export function layout(shift = 1) {
  return STOPS.map((s, i) => {
    const at = new THREE.Vector3(...s.at);
    const dir = new THREE.Vector3(Math.sin(s.face), 0, Math.cos(s.face));
    const right = new THREE.Vector3(dir.z, 0, -dir.x);
    if (i === 0) {
      return {
        at,
        cam: new THREE.Vector3(1.5 * shift, 7.5, 12),
        look: new THREE.Vector3(-6.5 * shift, 0.5, -20),
        park: new THREE.Vector3(1.5, 0, -1.5),
      };
    }
    return {
      at,
      dir,
      right,
      // `shift` moves the sculpture right of centre so the text card on
      // the left doesn't cover it. It is 0 on narrow screens.
      cam: at
        .clone()
        .addScaledVector(dir, shift ? 8.2 : 10.5)
        .add(UP.clone().multiplyScalar(shift ? 2.9 : 3.8))
        .addScaledVector(right, 0.6 * shift),
      // On narrow screens the card sits at the bottom, so aim lower and
      // let the sculpture fill the top half instead.
      look: at
        .clone()
        .add(UP.clone().multiplyScalar(shift ? 1.75 : -0.6))
        .addScaledVector(right, -2.3 * shift),
      park: at.clone().addScaledVector(dir, 0.8).addScaledVector(right, -2.8),
    };
  });
}

export function pathCurve(spots) {
  const pts = [new THREE.Vector3(0, 0, 8), ...spots.map((s) => s.park)];
  return new THREE.CatmullRomCurve3(pts, false, "centripetal", 0.5);
}
// getPoint(t) on a CatmullRomCurve3 spends equal t on each segment, so the
// robot's parking spot for stop i is at t = (i + 1) / (number of points - 1).
export const parkT = (i) => (i + 1) / STOPS.length;
