import { useState } from "react";

const baseProjects = [
  { title: 'Test Emman BOBO', category: 'Fashion', client: 'Editorial portrait', model: 'Test Emman BOBO', date: 'January 2026', location: 'Studio A', info: 'High-contrast fashion portraits with sculptural styling, soft motion, and a gallery-ready black-and-white finish.' },
  { title: 'Test Emman BOBO', category: 'Beauty', client: 'Beauty campaign', model: 'Test Emman BOBO', date: 'February 2026', location: 'Downtown loft', info: 'Close beauty frames and flowing hair direction shaped for model books, launch assets, and social crops.' },
  { title: 'Test Emman BOBO', category: 'Artiste', client: 'Model test', model: 'Test Emman BOBO', date: 'March 2026', location: 'North wall studio', info: 'Minimal wardrobe, long lines, and quiet posture arranged into a clean model-card sequence.' },
  { title: 'Test Emman BOBO', category: 'Beauty', client: 'Makeup study', model: 'Test Emman BOBO', date: 'April 2026', location: 'Mirror room', info: 'Graphic makeup, skin texture, and tight face crops photographed with crisp editorial restraint.' },
  { title: 'Test Emman BOBO', category: 'Brands', client: 'Designer lookbook', model: 'Test Emman BOBO', date: 'May 2026', location: 'Warehouse bay', info: 'A brand-forward fashion set built for web banners, product stories, and campaign teasers.' },
  { title: 'Test Emman BOBO', category: 'Events', client: 'Private wedding', model: 'Test Emman BOBO', date: 'June 2026', location: 'City hall', info: 'Documentary coverage with classic monochrome edits, candid movement, and polished couple portraits.' },
  { title: 'Test Emman BOBO', category: 'Portraits', client: 'Family session', model: 'Test Emman BOBO', date: 'July 2026', location: 'Home session', info: 'Warm documentary family images built around familiar rooms, touch, and unscripted expressions.' },
  { title: 'Test Emman BOBO', category: 'Brands', client: 'Founder campaign', model: 'Test Emman BOBO', date: 'August 2026', location: 'Client studio', info: 'Founder portraits, product-adjacent frames, and web-ready image sets for a polished launch.' },
  { title: 'Test Emman BOBO', category: 'Brands', client: 'Founder campaign', model: 'Test Emman BOBO', date: 'August 2026', location: 'Client studio', info: 'Founder portraits, product-adjacent frames, and web-ready image sets for a polished launch.' },
  { title: 'Test Emman BOBO', category: 'Brands', client: 'Founder campaign', model: 'Test Emman BOBO', date: 'August 2026', location: 'Client studio', info: 'Founder portraits, product-adjacent frames, and web-ready image sets for a polished launch.' },
  { title: 'Test Emman BOBO', category: 'Brands', client: 'Founder campaign', model: 'Test Emman BOBO', date: 'August 2026', location: 'Client studio', info: 'Founder portraits, product-adjacent frames, and web-ready image sets for a polished launch.' },
  { title: 'Test Emman BOBO', category: 'Brands', client: 'Founder campaign', model: 'Test Emman BOBO', date: 'August 2026', location: 'Client studio', info: 'Founder portraits, product-adjacent frames, and web-ready image sets for a polished launch.' },

];

const EXT = "webp"; // change to "png" if needed

export const projects = baseProjects.map((project, index) => ({
  ...project,
  slug: project.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, ""),

  thumb: `/photos/project-${index + 1}-shot-1.${EXT}`,

  images: Array.from(
    { length: 12 },
    (_, shotIndex) =>
      `/photos/project-${index + 1}-shot-${shotIndex + 1}.${EXT}`
  ),
}));

export const categories = ['All', 'Beauty', 'Brands', 'Artiste', 'Fashion', 'Events', 'Portraits'];
