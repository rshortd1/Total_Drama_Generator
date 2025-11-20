
export enum BodyType {
  MALE_BUFF = 'MALE_BUFF',
  MALE_SKINNY = 'MALE_SKINNY',
  MALE_BIG = 'MALE_BIG',
  FEMALE_CURVY = 'FEMALE_CURVY',
  FEMALE_ATHLETIC = 'FEMALE_ATHLETIC',
  FEMALE_PETITE = 'FEMALE_PETITE',
}

export interface ColorPalette {
  skin: string;
  skinShadow: string; // For neck/ear shadows
  hair: string;
  shirt: string;
  pants: string;
  jacket: string; // New: Jacket color
  shoes: string;
  shoeDetail: string; // Soles, laces
  secondary: string; // For graphic designs on shirts etc
  detail: string; // For buttons, pockets, strings
}

export interface ClothingState {
  isShortSleeve: boolean; // if true, render sleeve shape + skin arm. if false, render shirt arm.
  bottomType: 'PANTS' | 'SHORTS' | 'SKIRT';
  topStyleId: number; // Index for CLOTHING_OVERLAYS (vests, collars, etc)
  jacketId: number; // New: Index for JACKETS
}

export interface CharacterTraits {
  bodyType: BodyType;
  headShapeId: number;
  eyesId: number;
  mouthId: number;
  noseId: number;
  hairFrontId: number;
  hairBackId: number;
  eyebrowsId: number;
  facialHairId?: number; 
  facialAccessoryId?: number; // New: Piercings, freckles, etc.
  glassesId?: number; 
  hatId?: number;
  accessoryId?: number; // Necklaces, chokers
  shirtGraphicId: number;
  shoeId: number; // New shoe selector
  clothing: ClothingState;
  colors: ColorPalette;
  scale: {
    eyes: number;
    mouth: number;
    hair: number;
    height: number;
  };
}

export interface BodyDefinition {
  width: number;
  neckWidth: number;
  headOffset: { x: number; y: number };
  shoulderOffset: { x: number, y: number }; 
  pelvisOffset: { x: number; y: number };
  
  // Base Shapes - Now more detailed
  torso: string; 
  // Arms now split into upper/lower for better anatomy if needed, but we'll stick to single path with elbows
  armLeft: string; 
  armRight: string;
  legLeft: string; 
  legRight: string; 
  handLeft: string;
  handRight: string;
  
  // Connection points for shoes (x, y)
  ankleLeft: { x: number, y: number };
  ankleRight: { x: number, y: number };

  // Clothing Overlays (Specific to body shape)
  sleeveLeft: string; 
  sleeveRight: string; 
  shortsLeft: string; 
  shortsRight: string; 
  skirt: string; 
}
