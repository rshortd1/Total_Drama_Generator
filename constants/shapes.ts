
import { BodyType, BodyDefinition } from '../types';

// --- HEADS (TDI Style: Angular, Distinct Chins) ---
export const HEAD_SHAPES: string[] = [
  "M -45,-20 L -45,20 L -35,80 L 0,85 L 35,80 L 45,20 L 45,-20 C 45,-60 -45,-60 -45,-20 Z", // Standard Male
  "M -40,-10 C -45,-50 45,-50 40,-10 L 35,60 L 0,90 L -35,60 Z", // Sharp Chin Female
  "M -50,-20 L 50,-20 L 50,60 L 30,80 L -30,80 L -50,60 Z", // Blocky Jaw (Duncan-esque)
  "M -45,-20 C -55,-60 55,-60 45,-20 C 45,40 60,60 0,85 C -60,60 -45,40 -45,-20 Z", // Wide Cheeks (Owen-esque)
  "M -35,-30 L 35,-30 L 30,70 L 0,80 L -30,70 Z", // Slim Rectangle
  "M -40,-20 L 40,-20 L 50,30 L 20,85 L -20,85 L -50,30 Z", // Diamond Sharp
  "M -40,-10 C -40,-50 40,-50 40,-10 C 45,10 40,75 0,85 C -40,75 -45,10 -40,-10 Z", // Soft Round
  "M -45,-15 L 45,-15 L 45,40 L 25,90 L -25,90 L -45,40 Z", // Long Jaw
  "M -35,-25 L 35,-25 L 35,50 C 35,80 0,90 -35,50 Z", // U-Shape
  "M -50,-10 L -40,60 L 0,75 L 40,60 L 50,-10 L 30,-40 L -30,-40 Z", // Hexagon
  "M -30,-30 L 30,-30 L 40,30 L 15,95 L -15,95 L -40,30 Z", // Triangle Taper
  "M -40,-20 C -40,-60 40,-60 40,-20 L 40,50 L 60,50 L 60,70 L 20,90 L -20,90 L -60,70 L -60,50 L -40,50 Z", // Jowls
];

// --- EYES (TDI Style: Thicker outlines, uneven shapes) ---
// Coordinates roughly -30 to 30 on X
export const EYE_PAIRS: { sclera: string; pupil: string; lid?: string; highlight?: boolean }[] = [
  { // 0: Standard TDI Oval
    sclera: "M -32,-5 A 10,14 0 1,1 -32.1,-5 M 32,-5 A 10,14 0 1,1 31.9,-5",
    pupil: "M -30,-5 A 2.5,2.5 0 1,1 -30.1,-5 M 30,-5 A 2.5,2.5 0 1,1 29.9,-5",
    highlight: true
  },
  { // 1: The "Heather" / Sharp Almond
    sclera: "M -42,-2 Q -32,-12 -22,-2 Q -32,8 -42,-2 M 42,-2 Q 32,-12 22,-2 Q 32,8 42,-2",
    pupil: "M -32,-2 A 2,2 0 1,1 -32.1,-2 M 32,-2 A 2,2 0 1,1 31.9,-2",
    lid: "M -44,-4 L -20,-4 M 20,-4 L 44,-4", // Eyeliner
    highlight: true
  },
  { // 2: The "Duncan" / Bored Rectangles
    sclera: "M -40,-8 L -20,-8 L -20,5 L -40,5 Z M 40,-8 L 20,-8 L 20,5 L 40,5 Z",
    pupil: "M -30,-2 A 1.5,1.5 0 1,1 -30.1,-2 M 30,-2 A 1.5,1.5 0 1,1 29.9,-2",
    lid: "M -42,-8 L -18,-8 M 18,-8 L 42,-8",
    highlight: true
  },
  { // 3: The "Izzy" / Crazy Asymmetric
    sclera: "M -35,-5 A 12,12 0 1,1 -35.1,-5 M 35,-5 A 10,10 0 1,1 34.9,-5",
    pupil: "M -35,-5 A 2,2 0 1,1 -35.1,-5 M 35,-5 A 2,2 0 1,1 34.9,-5",
    highlight: true
  },
  { // 4: The "Lindsay" / Big Circles
    sclera: "M -35,0 A 13,13 0 1,1 -35.1,0 M 35,0 A 13,13 0 1,1 34.9,0",
    pupil: "M -35,0 A 4,4 0 1,1 -35.1,0 M 35,0 A 4,4 0 1,1 34.9,0",
    lid: "M -48,-10 L -45,-15 M -40,-12 L -38,-18 M -30,-12 L -28,-18 M 48,-10 L 45,-15 M 40,-12 L 38,-18 M 30,-12 L 28,-18", // Lashes
    highlight: true
  },
  { // 5: Beady Dots
    sclera: "",
    pupil: "M -25,-5 A 3,3 0 1,1 -25.1,-5 M 25,-5 A 3,3 0 1,1 24.9,-5"
  },
  { // 6: Angry Slant
    sclera: "M -40,-5 L -20,0 L -25,10 L -40,8 Z M 40,-5 L 20,0 L 25,10 L 40,8 Z",
    pupil: "M -30,2 A 1.5,1.5 0 1,1 -30.1,2 M 30,2 A 1.5,1.5 0 1,1 29.9,2"
  },
  { // 7: Half Lids
    sclera: "M -35,-5 A 10,10 0 0,0 -15,-5 L -15,5 A 10,10 0 0,1 -35,5 Z M 35,-5 A 10,10 0 0,1 15,-5 L 15,5 A 10,10 0 0,0 35,5 Z",
    pupil: "M -25,0 A 2,2 0 1,1 -25.1,0 M 25,0 A 2,2 0 1,1 24.9,0",
    lid: "M -38,-5 L -12,-5 M 12,-5 L 38,-5"
  },
  { // 8: Pac-Man
    sclera: "M -35,-5 L -25,-5 A 6,6 0 1,1 -35,-5 M 35,-5 L 25,-5 A 6,6 0 1,1 35,-5",
    pupil: "M -32,-5 A 2,2 0 1,1 -32.1,-5 M 28,-5 A 2,2 0 1,1 28.1,-5"
  },
  { // 9: Wide Apart Small
    sclera: "M -45,-5 A 6,8 0 1,1 -45.1,-5 M 45,-5 A 6,8 0 1,1 44.9,-5",
    pupil: "M -45,-5 A 2,2 0 1,1 -45.1,-5 M 45,-5 A 2,2 0 1,1 44.9,-5",
    highlight: true
  },
  { // 10: "The Gwen" / Sharp Liner
    sclera: "M -42,0 Q -32,-8 -22,0 Q -32,10 -42,0 M 42,0 Q 32,-8 22,0 Q 32,10 42,0",
    pupil: "M -32,0 A 2.5,2.5 0 1,1 -32.1,0 M 32,0 A 2.5,2.5 0 1,1 31.9,0",
    lid: "M -45,-2 L -18,-2 L -15,2 L -45,2 Z M 45,-2 L 18,-2 L 15,2 L 45,2 Z", // Thick liner shape
    highlight: true
  },
  { // 11: Worried Round
    sclera: "M -35,-5 A 10,10 0 1,1 -35.1,-5 M 35,-5 A 10,10 0 1,1 34.9,-5",
    pupil: "M -35,-5 A 2,2 0 1,1 -35.1,-5 M 35,-5 A 2,2 0 1,1 34.9,-5",
    lid: "M -40,-12 Q -35,-5 -30,-12 M 30,-12 Q 35,-5 40,-12"
  },
  { // 12: Square Glasses Eyes
    sclera: "M -38,-8 L -22,-8 L -22,8 L -38,8 Z M 38,-8 L 22,-8 L 22,8 L 38,8 Z",
    pupil: "M -30,0 A 2,2 0 1,1 -30.1,0 M 30,0 A 2,2 0 1,1 29.9,0"
  }
];

// --- BROWS ---
export const BROWS: string[] = [
  "M -35,-15 L -15,-15 M 15,-15 L 35,-15", // Flat
  "M -35,-18 L -15,-12 M 15,-12 L 35,-18", // Angry
  "M -35,-12 L -15,-18 M 15,-18 L 35,-12", // Sad
  "M -38,-15 Q -25,-25 -12,-15 M 12,-15 Q 25,-25 38,-15", // Arched
  "M -40,-15 L -30,-18 L -20,-15 L -10,-18 M 10,-18 L 20,-15 L 30,-18 L 40,-15", // Jagged
  "M -35,-15 L -15,-15 M 15,-20 L 35,-15", // Skeptical
  "M -45,-15 L -10,-15 M 10,-15 L 45,-15", // Unibrow
  "M -35,-15 Q -25,-20 -15,-15 L -15,-12 Q -25,-17 -35,-12 Z M 15,-15 Q 25,-20 35,-15 L 35,-12 Q 25,-17 15,-12 Z", // Thick Shaped
  "M -30,-15 L -20,-20 L -10,-15 M 10,-15 L 20,-20 L 30,-15", // Checkmark
];

// --- NOSES ---
// Coordinates roughly 0 to 25 Y
export const NOSES: string[] = [
  "M -2,8 L 8,22 L -5,22 Z", // Sharp Triangle
  "M 0,8 L 10,22 L 0,22", // Right Hook
  "M 0,8 L -10,22 L 0,22", // Left Hook
  "M 0,8 Q 8,15 0,22", // Bulbous
  "M 0,12 L 0,22 M -3,22 L 3,22", // T-shape
  "M -3,8 L -3,22 L 8,22", // L-shape
  "M 0,10 L 5,10 L 5,20 L -2,20", // Blocky C
  "M 0,8 L 0,22", // Line
  "M -4,18 Q 0,26 4,18", // Upturned
  "M 0,5 L -8,22 L 0,22 L 0,5 Z", // Wedge
  "M 0,8 Q -5,15 0,20 Q 5,15 0,8", // Button
  "M 0,5 L 4,18 L -4,22", // Crooked
  "M 0,10 L 8,18 L 0,22 L -8,18 Z", // Diamond
  "M 0,8 C 8,12 8,20 0,20 C -8,20 -8,12 0,8", // Round Piggy
];

// --- MOUTHS (TDI Style: Side mouths, expressive) ---
// Positioning: Drawn around y=45 in source, but will be translated up.
export const MOUTHS: { main: string; teeth?: string; tongue?: string; style?: 'line' }[] = [
  { main: "M -15,45 Q 0,55 15,45", style: 'line' }, // Smile
  { main: "M -20,45 Q 0,65 20,45 Z", teeth: "M -15,45 Q 0,55 15,45" }, // Grin
  { main: "M 5,45 L 25,45 L 20,55 Z", teeth: "M 8,45 L 22,45" }, // Side Smirk Right
  { main: "M -25,45 L -5,45 L 0,55 Z", teeth: "M -22,45 L -8,45" }, // Side Smirk Left
  { main: "M -15,45 L 10,45 L 15,40", style: 'line' }, // Zigzag Smirk
  { main: "M -15,45 Q 0,40 15,45 L 12,60 Q 0,65 -12,60 Z", tongue: "M -8,58 Q 0,50 8,58 Q 0,63 -8,58", teeth: "M -10,45 L 10,45 L 8,50 L -8,50 Z" }, // Yell
  { main: "M -15,50 L -10,48 L -5,50 L 0,48 L 5,50 L 10,48 L 15,50", style: 'line' }, // Wobbly
  { main: "M -15,55 Q 0,45 15,55", style: 'line' }, // Frown
  { main: "M -20,45 Q 0,65 20,45 Z", teeth: "M -5,45 L -5,52 L -2,52 L -2,45 M 2,45 L 2,52 L 5,52 L 5,45" }, // Gap Tooth
  { main: "M -5,50 A 3,3 0 1,1 -4.9,50", style: 'line' }, // Pursed
  { main: "M -20,45 Q 0,65 20,45 Z", teeth: "M -20,48 L 20,48 M -15,45 L -15,55 M -5,45 L -5,58 M 5,45 L 5,58 M 15,45 L 15,55" }, // Braces
  { main: "M -10,48 L 10,48", tongue: "M -6,48 Q 0,60 6,48", style: 'line' }, // Tongue Out
  { main: "M -20,45 Q 0,60 20,45 L 20,50 Q 0,65 -20,50 Z", teeth: "M -10,48 L 10,48 L 10,50 L -10,50 Z" }, // Lipstick
  { main: "M -20,45 L 20,45 L 20,55 L -20,55 Z", teeth: "M -20,50 L 20,50 M 0,45 L 0,55 M -10,45 L -10,55 M 10,45 L 10,55" }, // Gritted
  { main: "M -15,50 L 15,50", style: 'line' }, // Neutral Line
  { main: "M -15,45 Q 0,50 15,45 L 15,55 Q 0,60 -15,55 Z", teeth: "M -10,50 L 10,50 L 10,55 L -10,55 Z" }, // Buck teeth
  { main: "M -10,55 Q 0,45 10,55 Q 0,60 -10,55", tongue: "M -5,55 Q 0,50 5,55" }, // Open Frown
  { main: "M -15,45 L -5,40 L 5,45 L 15,40", style: 'line' }, // Skeptical Zigzag
  { main: "M -8,50 A 4,4 0 1,1 -8.1,50 M 8,50 A 4,4 0 1,1 7.9,50", style: 'line' }, // OO face
  { main: "M -20,50 Q 0,30 20,50", style: 'line' }, // Big Frown
];

// --- SHOES (TDI Style: Detailed, Layered) ---
// Coords: 0,0 is ankle. Negative X is Toe, Positive X is Heel. Negative Y is Up (Leg), Positive Y is Down (Ground).
export const SHOES: { main: string, detail?: string, sole?: string }[] = [
  // 0: Classic High Tops (Converse Style)
  {
    // Canvas body, high ankle
    main: "M -20,-30 L 15,-30 L 18,25 L -25,25 L -22,-15 Z", 
    // Rubber Sole + Toe Cap
    sole: "M -32,25 L 22,25 L 22,32 L -30,32 Q -32,32 -32,25 Z M -20,25 Q -15,25 -15,10 L -25,12 L -32,15 L -32,25 Z", 
    // Laces & Stitching
    detail: "M -15,-25 L -5,-25 M -15,-18 L -5,-18 M -15,-11 L -5,-11 M -15,-4 L -5,-4 M 2,-30 L 2,25" 
  },
  // 1: Combat Boots (Doc Martens Style)
  {
    // Tall leather shaft
    main: "M -22,-45 L 20,-45 L 22,25 L -28,25 L -28,15 Q -28,-10 -22,-45 Z",
    // Chunky lug sole
    sole: "M -32,25 L 25,25 L 25,38 L -32,38 Z M 25,25 L 25,35 M -32,25 L -32,35", 
    // Laces (Tight horizontal)
    detail: "M -15,-40 L 10,-40 M -15,-32 L 10,-32 M -15,-24 L 10,-24 M -15,-16 L 10,-16 M -15,-8 L 10,-8 M -15,0 L 10,0 M -15,8 L 10,8"
  },
  // 2: Retro Trainers (New Balance Style)
  {
    main: "M -18,-15 L 18,-15 L 20,20 L -28,20 L -25,-5 Z",
    sole: "M -30,20 L 22,20 L 24,30 L -30,30 L -32,25 Z M -30,25 L 24,25", // Split sole color
    detail: "M -10,-5 L 8,10 M -10,10 L 8,-5" // N logoish
  },
  // 3: Slip-Ons (Vans Style)
  {
    main: "M -20,-10 L 20,-10 L 22,22 L -28,22 L -25,-5 Z",
    sole: "M -30,22 L 24,22 L 24,28 L -30,28 Z",
    detail: "M -18,0 Q 0,8 18,0 M -25,22 L -25,28" // Elastic & heel tab
  },
  // 4: Mary Janes
  {
    main: "M -20,0 L 20,0 L 20,25 L -25,25 L -25,10 Q -25,0 -20,0 Z",
    sole: "M -25,25 L 20,25 L 20,28 L -25,28 Z",
    detail: "M -5,-2 L -5,5 M 0,-5 L 0,2" // Strap buckle
  },
  // 5: Platform Goth Boots
  {
    main: "M -22,-50 L 20,-50 L 22,20 L -28,20 L -25,-20 Z",
    sole: "M -35,20 L 28,20 L 28,50 L -35,50 Z M -35,35 L 28,35", // Huge platform with split
    detail: "M -22,-40 L 20,-40 M -22,-25 L 20,-25 M -22,-10 L 20,-10" // Buckles
  },
  // 6: Skate Shoes (Puffy)
  {
    main: "M -25,-15 L 25,-15 L 28,22 L -32,22 L -30,0 Z", // Wide
    sole: "M -35,22 L 30,22 L 30,28 L -35,28 Z",
    detail: "M -18,-8 Q 0,2 18,-8 M -22,5 L 22,5" // Puffy tongue & laces
  },
  // 7: Hiking Boots
  {
    main: "M -22,-30 L 22,-30 L 25,20 L -30,20 L -28,-10 Z",
    sole: "M -35,20 L 28,20 L 28,35 L -35,35 M -35,27 L 28,27", // Tread line
    detail: "M -15,-25 L -15,15 M 15,-25 L 15,15 M -15,-15 L 15,-15 M -15,-5 L 15,-5" // D-rings/Laces
  },
  // 8: Loafers / Dress Shoes
  {
    main: "M -20,-10 L 20,-10 L 22,25 L -28,25 L -25,-5 Z",
    sole: "M -28,25 L 22,25 L 22,30 L -28,30 Z M 12,30 L 12,35 L 22,35 L 22,30 Z", // Heel
    detail: "M -10,5 L 10,5" // Penny slot
  },
  // 9: Cowboy Boots
  {
    main: "M -25,-40 L 25,-40 L 20,25 L -35,25 L -30,-10 Z", // Pointy toe
    sole: "M -35,25 L 20,25 L 18,35 L 5,35 L 5,25 M -35,25 L -30,30 L 5,30", // Angled heel
    detail: "M -10,-30 L 10,-30 L 0,-20 Z M -5,10 Q 0,5 5,10" // Stitching
  },
  // 10: Modern Running Shoes
  {
    main: "M -20,-15 C -25,-5 -30,10 -30,20 L 20,20 L 22,-10 Z", // Streamlined
    sole: "M -32,20 L 25,20 L 28,30 L -35,28 Z M -10,20 L -10,28 M 10,20 L 10,29", // Tech sole
    detail: "M -15,0 L 15,10 M -15,10 L 15,0" // Design lines
  },
  // 11: Ugg-style Boots
  {
    main: "M -25,-35 L 25,-35 L 28,25 L -30,25 L -28,-10 Z", // Soft shape
    sole: "M -32,25 L 30,25 L 30,32 L -32,32 Z", // Foam sole
    detail: "M 0,-35 L 0,25" // Center seam
  },
  // 12: Sandals (Socks & Sandals vibe or thick strap)
  {
    main: "M -25,20 L 20,20 L 20,25 L -25,25 Z M -20,0 L 20,0 L 20,20 L -20,20 Z", // Strap & Sole base
    sole: "M -28,25 L 22,25 L 22,30 L -28,30 Z",
    detail: "M -20,5 L 20,5 M -20,15 L 20,15" // Double straps
  }
];

// --- HAIR FRONT ---
export const HAIR_FRONT: string[] = [
  "M -45,-30 C -45,-50 0,-50 0,-20 C 0,-50 45,-50 45,-30", // Curtain
  "M -45,-20 L -30,-40 L -15,-20 L 0,-40 L 15,-20 L 30,-40 L 45,-20", // Messy Spikes
  "M -40,-30 Q 0,-10 40,-30", // Swoop
  "M -40,-25 L 40,-25 L 40,-50 L -40,-50 Z", // Buzz Cut Line
  "M -45,-20 C -30,-10 30,-10 45,-20 L 45,-40 L -45,-40 Z", // Straight Across
  "M -20,-40 L -10,-20 L 0,-40 L 10,-20 L 20,-40", // Emo Fringe
  "M -50,-20 L -50,20 L -35,-10 M 50,-20 L 50,20 L 35,-10", // Sideburns
  "M -45,-30 Q 0,0 45,-30", // Deep Emo
  "M -30,-50 Q -15,-20 0,-50 Q 15,-20 30,-50", // Anime
  "M 0,-30 L 10,-10 L 20,-30 L 30,-10", // Asymmetric
  "M -35,-20 L 35,-20 L 25,80 L -25,80 Z", // Tapered
  "M -40,-40 L -20,-20 L 0,-40 L 20,-20 L 40,-40", // Zig Zag
  "M -45,-25 C -20,-15 20,-15 45,-25 L 45,-45 L -45,-45 Z", // Blocky
  "M -35,-30 Q 0,-20 35,-30 L 35,-10 Q 0,0 -35,-10 Z", // Headband
  "M -45,-30 C -30,-10 -10,-10 0,-30 C 10,-10 30,-10 45,-30", // Curly
  "M -25,-45 L -25,-25 L 25,-25 L 25,-45 Z", // Short Box
  "M -45,-20 Q -20,-35 0,-20 Q 20,-35 45,-20 L 45,-50 L -45,-50 Z", // Arches
  "M -40,-50 L -30,-20 L -20,-50 L -10,-20 L 0,-50 L 10,-20 L 20,-50 L 30,-20 L 40,-50", // Multi-spike
  "M -40,-30 L -40,-10 L 40,-10 L 40,-30", // Simple Box
  "M -30,-40 C -40,-20 -20,-20 -30,0", // Single Strand
  "M -50,-40 Q -25,-10 0,-30 Q 25,-10 50,-40", // Wavy Forehead
  "M -40,-30 L -20,-10 L 0,-30 L 20,-10 L 40,-30", // Jagged Low
  "M -35,-20 Q 0,-40 35,-20", // Receding
  "M -45,-20 L -45,0 L -35,-10 M 45,-20 L 45,0 L 35,-10", // Long Sideburns
  "M -30,-40 L 30,-40 L 30,-30 L -30,-30 Z", // High Hairline
  "M -50,-20 Q -25,0 0,-20 Q 25,0 50,-20", // Betty Boop
  "", // Bald
];

// --- HAIR BACK ---
export const HAIR_BACK: string[] = [
  "", 
  "M -50,-20 C -75,-60 -75,60 -30,85 L 30,85 C 75,60 75,-60 50,-20 Z", // Bob
  "M -50,-20 L -60,-70 L 60,-70 L 50,-20 Z", // Flat Top
  "M -50,-20 C -90,-20 -90,110 -40,130 L 40,130 C 90,110 90,-20 50,-20 Z", // Long Straight
  "M -10,-50 L -20,-95 L 20,-95 L 10,-50 Z", // High Pony
  "M -60,0 C -85,50 -65,100 -20,80 M 60,0 C 85,50 65,100 20,80", // Pigtails
  "M -55,-30 C -80,-80 80,-80 55,-30 C 100,0 100,60 50,60 C 50,90 -50,90 -50,60 C -100,60 -100,0 -55,-30", // Afro
  "M -50,-40 L -20,-110 L 20,-110 L 50,-40", // Mohawk
  "M -50,0 L -75,90 L -30,90 L -20,0 M 50,0 L 75,90 L 30,90 L 20,0", // Low Pigtails
  "M -45,-20 C -60,0 -50,60 -20,60 L 20,60 C 50,60 60,0 45,-20", // Mullet
  "M -55,-20 L -70,110 L 70,110 L 55,-20 Z", // Box Long
  "M -50,-30 C -85,0 -85,70 -60,100 L 60,100 C 85,70 85,0 50,-30", // Flared
  "M -45,-30 L -65,40 L -45,30 L -55,90 L 55,90 L 45,30 L 65,40 L 45,-30", // Spiky Layers
  "M -30,-50 L -45,-85 L -25,-85 L -15,-50 M 15,-50 L 25,-85 L 45,-85 L 30,-50", // Space Buns
  "M -50,-20 L -50,10 L 50,10 L 50,-20 Z", // Short Crop
  "M -55,-30 L -80,-10 L -55,10 L -55,-30 M 55,-30 L 80,-10 L 55,10 L 55,-30", // Side Puffs
  "M 0,-50 L -40,-90 L 40,-90 Z", // Top Spike
  "M -45,-30 C -80,-50 -80,20 -40,40 C -60,60 -40,100 0,100 C 40,100 60,60 40,40 C 80,20 80,-50 45,-30", // Messy Cloud
  "M -40,-20 L -40,-60 L 40,-60 L 40,-20", // Guile
  "M -50,-30 L -70,50 L 70,50 L 50,-30", // Triangle
  "M -50,-20 L -60,20 L -30,30 L 0,20 L 30,30 L 60,20 L 50,-20", // Shaggy
  "M -20,-50 L 0,-100 L 20,-50", // Gnome Spike
  "M -40,-30 C -60,-30 -60,60 -40,80 L 40,80 C 60,60 60,-30 40,-30", // Round Bob
  "M -30,-30 L -80,10 L -30,0 M 30,-30 L 80,10 L 30,0", // Wings
  "M -45,-20 C -45,20 -20,20 -20,50 L 20,50 C 20,20 45,20 45,-20", // Low Bun
  "M -50,-30 L -60,0 L 60,0 L 50,-30", // Bowl Cut
  "M -30,-50 L -80,-60 L -30,-40 M 30,-50 L 80,-60 L 30,-40", // Horizontal Spikes
  "M -50,-20 L -40,100 L 40,100 L 50,-20", // Straight Rect
];

export const FACIAL_HAIR: string[] = [
  "", 
  "M -10,60 L 10,60 L 0,70 Z", // Soul Patch
  "M -20,50 L -20,65 L 20,65 L 20,50 L 15,50 L 15,60 L -15,60 L -15,50 Z", // Goatee
  "M -25,45 L -5,48 L -25,51 M 25,45 L 5,48 L 25,51", // Whiskers
  "M -40,0 L -40,70 L 40,70 L 40,0 L 30,0 L 30,60 L -30,60 L -30,0 Z", // Full Beard Strap
  "M -20,48 L 20,48 L 20,52 L -20,52 Z", // Moustache
  "M -25,55 L -10,55 L -15,65 L -20,65 Z M 25,55 L 10,55 L 15,65 L 20,65 Z", // Chops
  "M -30,50 L 30,50 L 30,60 L -30,60 Z", // Stubble Rect
  "M 0,50 L -15,60 L 15,60 Z", // Chin Triangle
];

export const GLASSES: string[] = [
  "",
  "M -35,-10 L -5,-10 L -5,10 L -35,10 Z M 5,-10 L 35,-10 L 35,10 L 5,10 Z M -5,0 L 5,0", // Rect
  "M -35,0 A 10,10 0 1,1 -15,0 A 10,10 0 1,1 -35,0 M 15,0 A 10,10 0 1,1 35,0 A 10,10 0 1,1 15,0 M -15,0 L 15,0", // Round
  "M -40,-15 L -5,-5 L -15,10 L -40,0 Z M 40,-15 L 5,-5 L 15,10 L 40,0 Z M -5,-5 L 5,-5", // Cateye
  "M -38,-12 L -2,-12 L -2,12 L -38,12 Z M 2,-12 L 38,-12 L 38,12 L 2,12 Z M -2,0 L 2,0", // Big Nerd
  "M -35,-5 L -5,-5 L -5,5 L -35,5 Z M 5,-5 L 35,-5 L 35,5 L 5,5 Z M -5,0 L 5,0", // Slim Shades
  "M -35,-10 L -5,-10 L -5,10 C -5,18 -35,18 -35,10 Z M 5,-10 L 35,-10 L 35,10 C 35,18 5,18 5,10 Z M -5,0 L 5,0", // Aviator
  "M -20,-5 A 10,10 0 1,1 -20.1,-5 M -20,5 L -20,20", // Monocle
  "M -40,-15 L -5,-15 L -5,5 L -40,5 Z M 40,-15 L 5,-15 L 5,5 L 40,5 Z M -5,-5 L 5,-5 M -30,-5 L -15,-5 M 15,-5 L 30,-5", // Shutter Shades
  "M -38,-12 L -2,-12 L -2,12 L -38,12 Z M 2,-12 L 38,-12 L 38,12 L 2,12 Z M -2,0 L 2,0 M -35,-8 L -35,8 M -32,-8 L -32,8 M -29,-8 L -29,8", // Safety Goggles
  "M -35,-8 L -15,-8 L -15,8 L -35,8 Z M 15,-8 L 35,-8 L 35,8 L 15,8 Z M -15,0 L 15,0", // 3D Glasses
];

export const HATS: string[] = [
  "",
  "M -45,-30 L 45,-30 L 40,-70 L -40,-70 Z M -55,-30 L 55,-30 L 55,-25 L -55,-25 Z", // Top Hat
  "M -45,-40 A 45,45 0 0,1 45,-40 L 45,-30 L -45,-30 Z M 45,-30 L 65,-20 L -65,-20 L -45,-30", // Cap
  "M -40,-30 L 40,-30 L 30,-60 L -30,-60 Z", // Beanie
  "M -50,-40 L 50,-40 L 50,-30 L -50,-30 Z M -30,-40 L -30,-35 M 30,-40 L 30,-35", // Headband
  "M -15,-40 L 15,-40 L 15,-30 L -15,-30 Z", // Small Crown
  "M -50,-30 L 50,-30 L 50,-20 C 50,0 -50,0 -50,-20 Z M -30,-30 L -30,-70 L 30,-70 L 30,-30", // Cowboy Hat
  "M -40,-30 C -60,-30 -60,-60 -30,-60 L 30,-60 C 60,-60 60,-30 40,-30 L 45,-25", // Beret
  "M -40,-30 L 40,-30 L 45,-60 C 45,-90 -45,-90 -45,-60 Z", // Chef Hat
  "M -45,-25 L 45,-25 L 50,-35 L -50,-35 Z M -40,-35 C -40,-60 40,-60 40,-35", // Helmet
  "M -60,-20 L 60,-20 L 40,-40 L -40,-40 Z M -20,-40 L -20,-55 L 20,-55 L 20,-40", // Sombrero
  "M -40,-35 L 40,-35 L 40,-30 L -40,-30 Z M -35,-35 L -35,-30 L 35,-30 L 35,-35", // Visor
];

export const ACCESSORIES: string[] = [
  "",
  "M -20,90 Q 0,110 20,90", // Simple necklace
  "M -15,88 L 15,88 L 15,95 L -15,95 Z", // Choker
  "M -20,90 Q 0,120 20,90 L 20,92 Q 0,122 -20,92 Z M 0,121 L 0,130 L 5,125", // Pendant
  "M -15,90 L 0,115 L 15,90", // V Chain
  "M -18,88 L 18,88 L 18,92 L -18,92 Z M 0,92 L 0,95 A 2,2 0 0,1 0,99 A 2,2 0 0,1 0,95", // Dog tags
  "M -15,90 C -15,120 15,120 15,90", // Pearls
  "M -15,90 L 15,90 L 10,100 L -10,100 Z M -5,90 L -5,95 M 5,90 L 5,95", // Spiked Choker
  "M -20,95 L -25,105 L -5,105 L -10,95 Z M 20,95 L 25,105 L 5,105 L 10,95 Z M -5,100 A 5,5 0 1,1 -4.9,100", // Bowtie
  "M -25,88 L 25,88 L 25,110 L -25,110 Z", // Scarf wrapped
  "M -20,90 C -10,130 10,130 20,90 L 22,90 C 12,135 -12,135 -22,90 Z", // Gold Chain
];

export const FACIAL_ACCESSORIES: { path: string, fill: string, stroke?: string, type: 'piercing' | 'paint' }[] = [
  { path: "", fill: "none", type: 'paint' },
  { path: "M -38,-15 A 3,3 0 1,1 -38,-12", fill: "none", stroke: "#C0C0C0", type: 'piercing' }, // Eyebrow Ring L
  { path: "M 38,-15 A 3,3 0 1,1 38,-12", fill: "none", stroke: "#C0C0C0", type: 'piercing' }, // Eyebrow Ring R
  { path: "M -5,15 A 2,2 0 1,1 -5,18", fill: "#C0C0C0", type: 'piercing' }, // Nose Stud
  { path: "M 5,15 A 2.5,2.5 0 1,1 5,19", fill: "none", stroke: "#C0C0C0", type: 'piercing' }, // Nose Ring
  { path: "M -15,55 A 2,2 0 1,1 -15,58", fill: "none", stroke: "#000", type: 'piercing' }, // Lip Ring
  { path: "M -25,30 L -15,35", fill: "none", stroke: "#8B4513", type: 'paint' }, // Scar Cheek
  { path: "M -40,-10 L -30,0", fill: "none", stroke: "#8B4513", type: 'paint' }, // Scar Eye
  { path: "M -25,25 A 1,1 0 1,1 -25.1,25 M -15,28 A 1,1 0 1,1 -15.1,28 M 15,26 A 1,1 0 1,1 15.1,26 M 25,28 A 1,1 0 1,1 25.1,28", fill: "#AA6644", type: 'paint' }, // Freckles
  { path: "M -20,40 A 2,2 0 1,1 -20.1,40", fill: "#443322", type: 'paint' }, // Mole
  { path: "M -25,25 L -15,25 L -15,35 L -25,35 Z", fill: "#EAC086", stroke: "#D1A374", type: 'paint' }, // Band-aid
  { path: "M -40,-5 L 40,-5 L 40,15 L -40,15 Z", fill: "#000", stroke: "none", type: 'paint' }, // Eye Mask
  { path: "M -10,30 L 10,30 L 5,20 L -5,20 Z", fill: "#FF0000", stroke: "none", type: 'paint' }, // Clown Nose
];

export const SHIRT_GRAPHICS: string[] = [
  "",
  "M -15,150 L 15,150 L 0,180 Z", // Triangle
  "M -20,160 L 20,160 M -20,170 L 20,170", // Stripes
  "M 0,160 A 10,10 0 1,1 0.1,160", // Dot
  "M -10,150 L 0,170 L 10,150 L 0,190 Z", // Bolt
  "M -15,150 L 15,150 L 15,180 L -15,180 Z", // Box
  "M -10,160 L 5,150 L 5,170", // Check
  "M -15,155 A 15,15 0 0,1 15,155", // Arc
  "M 0,150 L 5,165 L 20,165 L 10,175 L 15,190 L 0,180 L -15,190 L -10,175 L -20,165 L -5,165 Z", // Star
  "M -12,150 L 12,180 M 12,150 L -12,180", // X
  "M -15,150 A 15,15 0 0,0 15,150", // Smile
  "M -10,150 L -10,180 M 0,150 L 0,180 M 10,150 L 10,180", // Vertical Lines
  "M -10,160 L 0,150 L 10,160 L 0,170 Z", // Diamond
  "M -15,150 Q 0,180 15,150", // Swoosh
  "M -10,155 L 10,155 L 0,175 Z", // Down Arrow
  "M -20,150 L -10,150 L -10,160 L -20,160 Z M 10,150 L 20,150 L 20,160 L 10,160 Z", // Pocket squares
  "M -20,140 L 20,140 L 20,180 L -20,180 Z M -15,145 L 15,145 L 15,175 L -15,175 Z", // Frame
  "M 0,150 L 5,160 L 0,170 L -5,160 Z", // Kite
  "M -10,150 C 10,150 10,180 -10,180 C -30,180 -30,150 -10,150", // Blob
];

// --- CLOTHING OVERLAYS (Shirts, Accessories) ---
export const CLOTHING_OVERLAYS: { id: number, name: string, path: (w: number) => string, hasOutline?: boolean }[] = [
  { id: 0, name: "None", path: () => "" },
  { id: 1, name: "Collar", path: (w) => `M -${w/4},100 L 0,130 L ${w/4},100 L 0,110 Z`, hasOutline: true },
  { id: 2, name: "V-Neck", path: (w) => `M -${w/2},100 L 0,140 L ${w/2},100 L ${w/2},105 L 0,150 L -${w/2},105 Z`, hasOutline: true },
  { id: 3, name: "Tank Straps", path: (w) => `M -${w/2},100 L -${w/3},100 L -${w/3},140 L -${w/2},140 Z M ${w/2},100 L ${w/3},100 L ${w/3},140 L ${w/2},140 Z` },
  { id: 4, name: "Stripe Horizontal", path: (w) => `M -${w/2},150 L ${w/2},150 L ${w/2},180 L -${w/2},180 Z` },
  { id: 5, name: "Stripe Vertical", path: (w) => `M -10,100 L 10,100 L 10,280 L -10,280 Z` },
  { id: 6, name: "Pocket", path: (w) => `M -${w/3},150 L -${w/6},150 L -${w/6},170 L -${w/3},170 Z` },
  { id: 7, name: "Tie", path: (w) => `M 0,100 L 5,110 L 8,180 L 0,190 L -8,180 L -5,110 Z`, hasOutline: true },
  { id: 8, name: "Scarf", path: (w) => `M -${w/3},100 C -${w/3},140 ${w/3},140 ${w/3},100 L ${w/3},120 C ${w/3},160 -${w/3},160 -${w/3},120 Z`, hasOutline: true },
  { id: 9, name: "Suspenders", path: (w) => `M -${w/3},100 L -${w/3},280 L -${w/4},280 L -${w/4},100 Z M ${w/3},100 L ${w/3},280 L ${w/4},280 L ${w/4},100 Z`, hasOutline: true },
];

// --- JACKETS / OUTERWEAR ---
// Rendered on top of the base shirt
export const JACKETS: { id: number, name: string, path: (w: number) => string, sleeveType: 'LONG' | 'NONE', hood?: string, hasCollar?: boolean }[] = [
  { id: 0, name: "None", path: (w) => "", sleeveType: 'NONE' },
  { 
    id: 1, name: "Open Hoodie", sleeveType: 'LONG',
    path: (w) => `M -${w/2},100 L -${w/2},280 L -${w/5},280 L -${w/5},100 L -${w/3},100 Z M ${w/2},100 L ${w/2},280 L ${w/5},280 L ${w/5},100 L ${w/3},100 Z M -${w/5},200 L -${w/2},220 M ${w/5},200 L ${w/2},220`,
    hood: "M -40,100 C -60,60 60,60 40,100 Z" // Renders behind neck
  },
  {
    id: 2, name: "Denim Vest", sleeveType: 'NONE',
    path: (w) => `M -${w/2},100 L -${w/2},280 L -${w/5},280 L -${w/5},260 L -${w/4},100 Z M ${w/2},100 L ${w/2},280 L ${w/5},280 L ${w/5},260 L ${w/4},100 Z M -${w/4},100 L ${w/4},100 L ${w/4},130 L -${w/4},130 Z`,
    hasCollar: true
  },
  {
    id: 3, name: "Biker Jacket", sleeveType: 'LONG',
    path: (w) => `M -${w/2},100 L -${w/2},260 L ${w/2},260 L ${w/2},100 L ${w/4},100 L 0,260 L -${w/4},100 Z`,
    hasCollar: true
  },
  {
    id: 4, name: "Varsity Jacket", sleeveType: 'LONG',
    path: (w) => `M -${w/2},100 L -${w/2},280 L -${w/6},280 L -${w/6},100 Z M ${w/2},100 L ${w/2},280 L ${w/6},280 L ${w/6},100 Z`
  },
  {
    id: 5, name: "Trench Coat", sleeveType: 'LONG',
    path: (w) => `M -${w/2},100 L -${w/2},290 L 0,290 L -${w/6},100 Z M ${w/2},100 L ${w/2},290 L 0,290 L ${w/6},100 Z`
  }
];

// --- BODIES (Anatomy: Ankles higher, legs taper) ---
export const BODIES: Record<BodyType, BodyDefinition> = {
  [BodyType.MALE_BUFF]: {
    width: 140,
    neckWidth: 40,
    headOffset: { x: 0, y: 90 },
    shoulderOffset: { x: 70, y: 110 },
    pelvisOffset: { x: 0, y: 280 },
    // Torso: Inverted Triangle, very sharp
    torso: "M -75,100 L 75,100 L 45,280 L -45,280 Z",
    // Arms: Huge biceps, forearms
    armLeft: "M -72,105 C -100,105 -120,150 -105,180 L -100,210 L -80,140 L -72,125 Z",
    armRight: "M 72,105 C 100,105 120,150 105,180 L 100,210 L 80,140 L 72,125 Z",
    // Hands: Fist-like
    handLeft: "M -105,208 L -120,215 L -115,235 L -95,230 L -95,210 Z",
    handRight: "M 105,208 L 120,215 L 115,235 L 95,230 L 95,210 Z",
    // Legs: Chicken legs - thin and tapering
    legLeft: "M -45,280 L -50,340 L -40,420 L -20,420 L -15,340 L -15,280 Z",
    legRight: "M 45,280 L 50,340 L 40,420 L 20,420 L 15,340 L 15,280 Z",
    // Ankle: Moved UP (y=410 instead of 420) so shoe covers end of leg
    ankleLeft: { x: -30, y: 410 },
    ankleRight: { x: 30, y: 410 },
    sleeveLeft: "M -72,105 L -90,130 L -72,125 Z",
    sleeveRight: "M 72,105 L 90,130 L 72,125 Z",
    shortsLeft: "M -45,280 L -48,330 L -15,330 L -15,280 Z",
    shortsRight: "M 45,280 L 48,330 L 15,330 L 15,280 Z",
    skirt: "M -45,280 L 45,280 L 60,340 L -60,340 Z",
  },
  [BodyType.MALE_SKINNY]: {
    width: 70,
    neckWidth: 18,
    headOffset: { x: 0, y: 90 },
    shoulderOffset: { x: 35, y: 110 },
    pelvisOffset: { x: 0, y: 280 },
    torso: "M -35,100 L 35,100 L 30,280 L -30,280 Z",
    armLeft: "M -35,105 L -45,150 L -50,200 L -40,200 L -30,120 Z",
    armRight: "M 35,105 L 45,150 L 50,200 L 40,200 L 30,120 Z",
    handLeft: "M -50,200 L -55,210 L -60,230 L -45,230 L -40,200 Z",
    handRight: "M 50,200 L 55,210 L 60,230 L 45,230 L 40,200 Z",
    legLeft: "M -30,280 L -28,350 L -25,420 L -18,420 L -15,280 Z",
    legRight: "M 30,280 L 28,350 L 25,420 L 18,420 L 15,280 Z",
    ankleLeft: { x: -21, y: 410 },
    ankleRight: { x: 21, y: 410 },
    sleeveLeft: "M -35,105 L -40,130 L -32,120 Z",
    sleeveRight: "M 35,105 L 40,130 L 32,120 Z",
    shortsLeft: "M -30,280 L -30,340 L -15,340 L -15,280 Z",
    shortsRight: "M 30,280 L 30,340 L 15,340 L 15,280 Z",
    skirt: "M -30,280 L 30,280 L 40,340 L -40,340 Z",
  },
  [BodyType.MALE_BIG]: {
    width: 160,
    neckWidth: 50,
    headOffset: { x: 0, y: 90 },
    shoulderOffset: { x: 80, y: 130 },
    pelvisOffset: { x: 0, y: 300 },
    torso: "M -60,100 C -120,160 -120,280 -50,300 L 50,300 C 120,280 120,160 60,100 Z",
    armLeft: "M -80,130 L -110,220 L -90,230 L -70,150 Z",
    armRight: "M 80,130 L 110,220 L 90,230 L 70,150 Z",
    handLeft: "M -110,220 C -130,240 -90,250 -90,230 Z",
    handRight: "M 110,220 C 130,240 90,250 90,230 Z",
    legLeft: "M -50,300 L -55,360 L -35,420 L -15,420 L -10,300 Z",
    legRight: "M 50,300 L 55,360 L 35,420 L 15,420 L 10,300 Z",
    ankleLeft: { x: -25, y: 410 },
    ankleRight: { x: 25, y: 410 },
    sleeveLeft: "M -80,130 L -90,160 L -70,150 Z",
    sleeveRight: "M 80,130 L 90,160 L 70,150 Z",
    shortsLeft: "M -50,300 L -52,350 L -20,350 L -20,300 Z",
    shortsRight: "M 50,300 L 52,350 L 20,350 L 20,300 Z",
    skirt: "M -50,300 L 50,300 L 65,360 L -65,360 Z",
  },
  [BodyType.FEMALE_CURVY]: {
    width: 80,
    neckWidth: 20,
    headOffset: { x: 0, y: 90 },
    shoulderOffset: { x: 40, y: 110 },
    pelvisOffset: { x: 0, y: 280 },
    torso: "M -35,100 C -50,110 -50,130 -25,180 C -65,210 -65,260 -35,280 L 35,280 C 65,260 65,210 25,180 C 50,130 50,110 35,100 Z",
    armLeft: "M -40,110 L -55,155 L -60,200 L -50,205 L -35,120 Z",
    armRight: "M 40,110 L 55,155 L 60,200 L 50,205 L 35,120 Z",
    handLeft: "M -60,200 L -65,210 L -60,225 L -50,225 L -50,205 Z",
    handRight: "M 60,200 L 65,210 L 60,225 L 50,225 L 50,205 Z",
    legLeft: "M -35,280 L -45,350 L -35,420 L -15,420 L -10,350 L -15,280 Z",
    legRight: "M 35,280 L 45,350 L 35,420 L 15,420 L 10,350 L 15,280 Z",
    ankleLeft: { x: -25, y: 410 },
    ankleRight: { x: 25, y: 410 },
    sleeveLeft: "M -40,110 L -45,130 L -32,120 Z",
    sleeveRight: "M 40,110 L 45,130 L 32,120 Z",
    shortsLeft: "M -35,280 L -40,320 L -15,320 L -15,280 Z",
    shortsRight: "M 35,280 L 40,320 L 15,320 L 15,280 Z",
    skirt: "M -35,280 L 35,280 L 50,340 L -50,340 Z",
  },
  [BodyType.FEMALE_ATHLETIC]: {
    width: 90,
    neckWidth: 25,
    headOffset: { x: 0, y: 90 },
    shoulderOffset: { x: 45, y: 110 },
    pelvisOffset: { x: 0, y: 280 },
    torso: "M -45,100 L 45,100 L 40,280 L -40,280 Z",
    armLeft: "M -45,110 L -65,150 L -70,200 L -60,205 L -40,120 Z",
    armRight: "M 45,110 L 65,150 L 70,200 L 60,205 L 40,120 Z",
    handLeft: "M -70,200 L -75,215 L -70,230 L -60,230 L -60,205 Z",
    handRight: "M 70,200 L 75,215 L 70,230 L 60,230 L 60,205 Z",
    legLeft: "M -40,280 L -40,350 L -35,420 L -20,420 L -15,280 Z",
    legRight: "M 40,280 L 40,350 L 35,420 L 20,420 L 15,280 Z",
    ankleLeft: { x: -27, y: 410 },
    ankleRight: { x: 27, y: 410 },
    sleeveLeft: "M -45,110 L -50,135 L -40,120 Z",
    sleeveRight: "M 45,110 L 50,135 L 40,120 Z",
    shortsLeft: "M -40,280 L -40,330 L -15,330 L -15,280 Z",
    shortsRight: "M 40,280 L 40,330 L 15,330 L 15,280 Z",
    skirt: "M -40,280 L 40,280 L 55,340 L -55,340 Z",
  },
  [BodyType.FEMALE_PETITE]: {
    width: 60,
    neckWidth: 15,
    headOffset: { x: 0, y: 90 },
    shoulderOffset: { x: 30, y: 110 },
    pelvisOffset: { x: 0, y: 270 },
    torso: "M -25,100 L 25,100 L 35,270 L -35,270 Z",
    armLeft: "M -25,110 L -40,150 L -45,200 L -38,205 L -20,120 Z",
    armRight: "M 25,110 L 40,150 L 45,200 L 38,205 L 20,120 Z",
    handLeft: "M -45,200 L -50,210 L -45,220 L -38,220 L -38,205 Z",
    handRight: "M 45,200 L 50,210 L 45,220 L 38,220 L 38,205 Z",
    legLeft: "M -35,270 L -30,340 L -28,410 L -20,410 L -15,270 Z",
    legRight: "M 35,270 L 30,340 L 28,410 L 20,410 L 15,270 Z",
    ankleLeft: { x: -24, y: 410 },
    ankleRight: { x: 24, y: 410 },
    sleeveLeft: "M -25,110 L -30,130 L -20,120 Z",
    sleeveRight: "M 25,110 L 30,130 L 20,120 Z",
    shortsLeft: "M -35,270 L -34,320 L -15,320 L -15,270 Z",
    shortsRight: "M 35,270 L 34,320 L 15,320 L 15,270 Z",
    skirt: "M -35,270 L 35,270 L 45,330 L -45,330 Z",
  }
};
