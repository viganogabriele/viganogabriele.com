export const worlds = [
  { id: "top", label: "Home", colors: ["#141e69", "#405be0", "#95dfff", "#fff4ea"], tilt: -.43, ring: 1.94 },
  { id: "about", label: "Profile", colors: ["#061953", "#1274a1", "#83d4bd", "#f7ffff"], tilt: .32, ring: 0 },
  { id: "expertise", label: "Capabilities", colors: ["#401044", "#992f60", "#ff8e69", "#ffe4ab"], tilt: -.24, ring: 1.72 },
  { id: "projects", label: "Projects", colors: ["#1e0a57", "#6f35ce", "#c597ff", "#fff5fb"], tilt: .42, ring: 2.12 },
  { id: "stack", label: "Toolkit", colors: ["#062948", "#007c92", "#55eadd", "#e7ffff"], tilt: -.72, ring: 0 },
  { id: "journey", label: "Experience", colors: ["#4c182e", "#c25631", "#ffba62", "#fff4b6"], tilt: -.38, ring: 1.86 },
  { id: "notes", label: "Notes", colors: ["#16156a", "#344cc4", "#86bdff", "#e4ffff"], tilt: .62, ring: 0 },
  { id: "certifications", label: "Credentials", colors: ["#3c2168", "#9d5a99", "#f7b7c9", "#fff5da"], tilt: -.64, ring: 1.58 },
];

export function randomSequence(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
