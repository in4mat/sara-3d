// Timeline focus anchors: names of `focus-*` empty objects inside the glb, ordered to match
// the highlights entries in Resume.tsx.
// Single source of truth for entry count and camera stops — shared by Scene.tsx and Resume.tsx.
// When adding/removing entries, update this list and Resume.tsx together; Scene.tsx derives
// node count M and frame ranges automatically.
export const FOCUS_POINTS = ['focus-1', 'focus-2', 'focus-3'] as const

// Frames allocated per timeline node in the camera animation (node k lands on frame k * FRAMES_PER_NODE).
export const FRAMES_PER_NODE = 50
