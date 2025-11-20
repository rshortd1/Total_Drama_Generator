
import { CharacterTraits, BodyType } from '../types';
import { 
  SKIN_TONES, HAIR_COLORS, CLOTHES_COLORS 
} from '../constants/palettes';
import { 
  HEAD_SHAPES, EYE_PAIRS, MOUTHS, NOSES, HAIR_FRONT, HAIR_BACK, BROWS, FACIAL_HAIR, GLASSES, SHIRT_GRAPHICS, HATS, CLOTHING_OVERLAYS, ACCESSORIES, SHOES, JACKETS, FACIAL_ACCESSORIES
} from '../constants/shapes';

const getRandomItem = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const getRandomId = (arr: any[]): number => Math.floor(Math.random() * arr.length);
const getRandomRange = (min: number, max: number): number => Math.random() * (max - min) + min;

// Helper to darken color for shadow
const darken = (hex: string, percent: number) => {
  let r = parseInt(hex.substring(1, 3), 16);
  let g = parseInt(hex.substring(3, 5), 16);
  let b = parseInt(hex.substring(5, 7), 16);

  r = Math.floor(r * (1 - percent));
  g = Math.floor(g * (1 - percent));
  b = Math.floor(b * (1 - percent));

  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
};

export const generateRandomCharacter = (): CharacterTraits => {
  const bodyTypes = Object.values(BodyType);
  const bodyType = getRandomItem(bodyTypes) as BodyType;

  const scale = {
    eyes: getRandomRange(0.85, 1.1),
    mouth: getRandomRange(0.9, 1.1),
    hair: getRandomRange(0.98, 1.05),
    height: getRandomRange(0.95, 1.05)
  };

  const shirtColor = getRandomItem(CLOTHES_COLORS);
  const skinColor = getRandomItem(SKIN_TONES);
  // Ensure secondary color contrasts a bit or is neutral
  const secondaryColor = Math.random() > 0.5 ? '#FFFFFF' : '#111111';
  
  // Jacket logic: 40% chance of having a jacket
  const hasJacket = Math.random() > 0.6;
  // Pick a jacket color that is potentially different from the shirt
  let jacketColor = getRandomItem(CLOTHES_COLORS);
  // Simple check to avoid exact same color (not perfect but helps)
  if (jacketColor === shirtColor) {
     jacketColor = '#1a1a1a'; // Default to black leather/denim if collision
  }

  const hasFacialHair = Math.random() > 0.7; 
  const hasGlasses = Math.random() > 0.8; 
  const hasHat = Math.random() > 0.85;
  const hasAccessory = Math.random() > 0.7;
  const hasFacialAccessory = Math.random() > 0.75;

  // Clothing Logic
  const isShortSleeve = Math.random() > 0.4; // 60% chance short sleeve
  const bottomRoll = Math.random();
  let bottomType: 'PANTS' | 'SHORTS' | 'SKIRT' = 'PANTS';
  if (bottomRoll > 0.6) bottomType = 'SHORTS';
  if (bottomRoll > 0.9 && bodyType.includes('FEMALE')) bottomType = 'SKIRT';

  return {
    bodyType,
    headShapeId: getRandomId(HEAD_SHAPES),
    eyesId: getRandomId(EYE_PAIRS),
    mouthId: getRandomId(MOUTHS),
    noseId: getRandomId(NOSES),
    hairFrontId: getRandomId(HAIR_FRONT),
    hairBackId: getRandomId(HAIR_BACK),
    eyebrowsId: getRandomId(BROWS),
    facialHairId: hasFacialHair ? getRandomId(FACIAL_HAIR) : 0, 
    facialAccessoryId: hasFacialAccessory ? getRandomId(FACIAL_ACCESSORIES) : 0,
    glassesId: hasGlasses ? getRandomId(GLASSES) : 0,
    hatId: hasHat ? getRandomId(HATS) : 0,
    accessoryId: hasAccessory ? getRandomId(ACCESSORIES) : 0,
    shirtGraphicId: getRandomId(SHIRT_GRAPHICS),
    shoeId: getRandomId(SHOES),
    clothing: {
      isShortSleeve,
      bottomType,
      topStyleId: getRandomId(CLOTHING_OVERLAYS),
      jacketId: hasJacket ? getRandomId(JACKETS) : 0,
    },
    colors: {
      skin: skinColor,
      skinShadow: darken(skinColor, 0.15),
      hair: getRandomItem(HAIR_COLORS),
      shirt: shirtColor,
      pants: getRandomItem(CLOTHES_COLORS),
      jacket: jacketColor,
      shoes: Math.random() > 0.5 ? '#333' : getRandomItem(CLOTHES_COLORS),
      shoeDetail: Math.random() > 0.5 ? '#FFF' : '#000',
      secondary: secondaryColor,
      detail: Math.random() > 0.5 ? '#FFF' : '#000',
    },
    scale,
  };
};
