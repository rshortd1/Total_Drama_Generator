
import React, { forwardRef } from 'react';
import { CharacterTraits } from '../types';
import { 
  BODIES, HEAD_SHAPES, EYE_PAIRS, MOUTHS, NOSES, HAIR_FRONT, HAIR_BACK, BROWS, FACIAL_HAIR, GLASSES, SHIRT_GRAPHICS, HATS, CLOTHING_OVERLAYS, ACCESSORIES, SHOES, JACKETS, FACIAL_ACCESSORIES
} from '../constants/shapes';

interface Props {
  traits: CharacterTraits;
  id?: string;
}

const CharacterViewer = forwardRef<SVGSVGElement, Props>(({ traits, id }, ref) => {
  const { 
    bodyType, headShapeId, eyesId, mouthId, noseId, hairFrontId, hairBackId, eyebrowsId, 
    facialHairId, facialAccessoryId, glassesId, hatId, accessoryId, shirtGraphicId, shoeId, clothing, colors, scale 
  } = traits;

  const bodyDef = BODIES[bodyType];
  const strokeWidth = 3.5; 
  const strokeColor = '#1a1a1a'; 

  // Dynamic Transforms
  const headY = bodyDef.headOffset.y - 95; // Raised head slightly
  
  const eyeDef = EYE_PAIRS[eyesId] || EYE_PAIRS[0];
  const mouthDef = MOUTHS[mouthId] || MOUTHS[0];
  const clothingOverlay = CLOTHING_OVERLAYS[clothing.topStyleId] || CLOTHING_OVERLAYS[0];
  const jacketDef = JACKETS[clothing.jacketId] || JACKETS[0];
  const shoeDef = SHOES[shoeId || 0];
  const facialAccessory = FACIAL_ACCESSORIES[facialAccessoryId || 0];

  // Determine arm color based on jacket
  const hasLongSleeveJacket = jacketDef.sleeveType === 'LONG';
  const armFillColor = hasLongSleeveJacket ? colors.jacket : (clothing.isShortSleeve ? colors.skin : colors.shirt);

  return (
    <svg 
      ref={ref}
      id={id}
      viewBox="-250 -50 500 600" 
      className="w-full h-full drop-shadow-xl"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform={`translate(0, 0) scale(1, ${scale.height})`}>

        {/* --- LAYER 1: Back Hair & Hoods --- */}
        <g transform={`translate(0, ${headY})`}>
           {/* Jacket Hood (Behind Head) */}
           {jacketDef.hood && (
             <path d={jacketDef.hood} fill={colors.jacket} stroke={strokeColor} strokeWidth={strokeWidth} strokeLinejoin="round" />
           )}
           
           <g transform={`scale(${scale.hair})`}>
              <path d={HAIR_BACK[hairBackId]} fill={colors.hair} stroke={strokeColor} strokeWidth={strokeWidth} strokeLinejoin="round" />
           </g>
        </g>

        {/* --- LAYER 2: Legs & Bottoms --- */}
        {/* Render full leg shapes first */}
        <path 
          d={bodyDef.legLeft} 
          fill={clothing.bottomType === 'PANTS' ? colors.pants : colors.skin} 
          stroke={strokeColor} 
          strokeWidth={strokeWidth} 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        <path 
          d={bodyDef.legRight} 
          fill={clothing.bottomType === 'PANTS' ? colors.pants : colors.skin} 
          stroke={strokeColor} 
          strokeWidth={strokeWidth} 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />

        {/* Shorts Overlay */}
        {clothing.bottomType === 'SHORTS' && (
          <>
             <path d={bodyDef.shortsLeft} fill={colors.pants} stroke={strokeColor} strokeWidth={strokeWidth} strokeLinejoin="round" />
             <path d={bodyDef.shortsRight} fill={colors.pants} stroke={strokeColor} strokeWidth={strokeWidth} strokeLinejoin="round" />
          </>
        )}

        {/* Shoes - Attached to Ankles with overlap to hide seams */}
        {/* Note: Shoes are rendered AFTER legs, but since shoe paths extend UP (negative Y) from ankle, they cover the leg end */}
        <g transform={`translate(${bodyDef.ankleLeft.x}, ${bodyDef.ankleLeft.y})`}>
           {/* Shoe Tongue/Backing to hide ankle seam */}
           <path d="M -12,-10 L 12,-10 L 12,5 L -12,5 Z" fill={colors.shoeDetail} /> 
           {/* Main Shoe Body First */}
           <path d={shoeDef.main} fill={colors.shoes} stroke={strokeColor} strokeWidth={strokeWidth} strokeLinejoin="round" />
           {/* Sole/Toe Cap Overlays Second */}
           <path d={shoeDef.sole} fill={colors.shoeDetail} stroke={strokeColor} strokeWidth={strokeWidth} strokeLinejoin="round" />
           {/* Details/Laces Last */}
           {shoeDef.detail && <path d={shoeDef.detail} fill="none" stroke={colors.shoeDetail} strokeWidth={2} strokeLinecap="round" />}
        </g>
        <g transform={`translate(${bodyDef.ankleRight.x}, ${bodyDef.ankleRight.y}) scale(-1, 1)`}>
           <path d="M -12,-10 L 12,-10 L 12,5 L -12,5 Z" fill={colors.shoeDetail} />
           <path d={shoeDef.main} fill={colors.shoes} stroke={strokeColor} strokeWidth={strokeWidth} strokeLinejoin="round" />
           <path d={shoeDef.sole} fill={colors.shoeDetail} stroke={strokeColor} strokeWidth={strokeWidth} strokeLinejoin="round" />
           {shoeDef.detail && <path d={shoeDef.detail} fill="none" stroke={colors.shoeDetail} strokeWidth={2} strokeLinecap="round" />}
        </g>

        {/* --- LAYER 3: Torso, Shirt, Jacket --- */}
        <g>
          {/* Base Shirt Torso */}
          <path d={bodyDef.torso} fill={colors.shirt} stroke={strokeColor} strokeWidth={strokeWidth} strokeLinejoin="round" />
          
          {/* Shirt Overlay (Collars, Stripes, Vests underneath) */}
          {clothingOverlay.id !== 0 && (
             <path 
              d={clothingOverlay.path(bodyDef.width)} 
              fill={clothingOverlay.hasOutline ? colors.detail : colors.detail} 
              stroke={clothingOverlay.hasOutline ? strokeColor : 'none'} 
              strokeWidth={clothingOverlay.hasOutline ? strokeWidth : 0}
              opacity={clothingOverlay.hasOutline ? 1 : 0.8} 
            />
          )}

          {/* Skirt Overlay (Sits on top of torso bottom) */}
          {clothing.bottomType === 'SKIRT' && (
             <path d={bodyDef.skirt} fill={colors.pants} stroke={strokeColor} strokeWidth={strokeWidth} strokeLinejoin="round" />
          )}

          {/* Shirt Graphic (Only visible if jacket doesn't cover it completely, which our open jackets don't) */}
          {SHIRT_GRAPHICS[shirtGraphicId] && (
             <path d={SHIRT_GRAPHICS[shirtGraphicId]} fill={colors.secondary} stroke="none" opacity="0.9" />
          )}

          {/* JACKET LAYER (On top of shirt/graphic) */}
          {jacketDef.id !== 0 && (
            <path 
              d={jacketDef.path(bodyDef.width)} 
              fill={colors.jacket} 
              stroke={strokeColor} 
              strokeWidth={strokeWidth} 
              strokeLinejoin="round" 
            />
          )}
        </g>

        {/* --- LAYER 4: Arms --- */}
        {/* Left Arm */}
        <path 
          d={bodyDef.armLeft} 
          fill={armFillColor} 
          stroke={strokeColor} 
          strokeWidth={strokeWidth} 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        {/* Right Arm */}
        <path 
          d={bodyDef.armRight} 
          fill={armFillColor} 
          stroke={strokeColor} 
          strokeWidth={strokeWidth} 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        
        {/* Shirt Sleeves (Render only if shirt is short sleeve AND no long jacket is covering it) */}
        {/* If there is a jacket with NO sleeves (vest), and shirt is short sleeve, we render sleeves. */}
        {/* If jacket has LONG sleeves, we don't render shirt sleeves. */}
        {(clothing.isShortSleeve && !hasLongSleeveJacket) && (
          <>
             <path d={bodyDef.sleeveLeft} fill={colors.shirt} stroke={strokeColor} strokeWidth={strokeWidth} />
             <path d={bodyDef.sleeveRight} fill={colors.shirt} stroke={strokeColor} strokeWidth={strokeWidth} />
          </>
        )}

        <path d={bodyDef.handLeft} fill={colors.skin} stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
        <path d={bodyDef.handRight} fill={colors.skin} stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />


        {/* --- LAYER 5: Head & Neck --- */}
        <g transform={`translate(0, ${headY})`}>
          {/* Neck */}
          <path 
            d={`M -${bodyDef.neckWidth/2},20 L -${bodyDef.neckWidth/2},90 L ${bodyDef.neckWidth/2},90 L ${bodyDef.neckWidth/2},20`} 
            fill={colors.skin} 
            stroke={strokeColor} 
            strokeWidth={strokeWidth} 
          />
          {/* Neck Shadow for Depth */}
           <path 
            d={`M -${bodyDef.neckWidth/2},40 Q 0,60 ${bodyDef.neckWidth/2},40 L ${bodyDef.neckWidth/2},20 L -${bodyDef.neckWidth/2},20 Z`} 
            fill={colors.skinShadow} 
            opacity="0.5"
          />

          {/* Accessories (Chokers/Necklaces) */}
          {accessoryId !== 0 && (
            <g transform="translate(0, -5)">
              <path d={ACCESSORIES[accessoryId || 0]} fill="none" stroke={colors.detail} strokeWidth={3} />
              {/* Simple fill for filled accessories like pendants */}
              <path d={ACCESSORIES[accessoryId || 0]} fill={colors.secondary} stroke="none" />
            </g>
          )}

          {/* Ears */}
          <path d="M -40,0 C -55,-10 -55,20 -40,25" fill={colors.skin} stroke={strokeColor} strokeWidth={strokeWidth} transform="translate(-2,0)" />
          <path d="M 40,0 C 55,-10 55,20 40,25" fill={colors.skin} stroke={strokeColor} strokeWidth={strokeWidth} transform="translate(2,0)" />

          {/* Head Shape */}
          <path d={HEAD_SHAPES[headShapeId]} fill={colors.skin} stroke={strokeColor} strokeWidth={strokeWidth} />

          {/* --- FACE GROUP --- */}
          {/* Slightly offset down (8) to center face on typical head shapes */}
          <g transform="translate(0, 8)">
            
            {/* Facial Hair (Under Mouth) - Moved relative to mouth position */}
            {facialHairId !== 0 && (
              <g transform="translate(0, -5)">
                <path d={FACIAL_HAIR[facialHairId || 0]} fill={colors.hair} stroke={strokeColor} strokeWidth={2} />
              </g>
            )}

            {/* Cheek Details (Subtle) */}
            <path d="M -35,25 Q -25,30 -35,35 M 35,25 Q 25,30 35,35" fill="none" stroke={colors.skinShadow} strokeWidth="2" opacity="0.6" />

            {/* FACIAL ACCESSORIES (Paint/Freckles/Scars - UNDER glasses/eyes usually, but some are piercings) */}
            {facialAccessoryId !== 0 && facialAccessory && (
              <g transform="translate(0, -5)">
                <path 
                  d={facialAccessory.path} 
                  fill={facialAccessory.fill} 
                  stroke={facialAccessory.stroke || 'none'} 
                  strokeWidth={facialAccessory.stroke ? 2 : 0} 
                  opacity={facialAccessory.type === 'paint' ? 0.7 : 1}
                />
              </g>
            )}

            {/* EYES - Moved up (-12) and scaled */}
            <g transform={`translate(0, -12) scale(${scale.eyes})`}> 
              {/* Sclera */}
              {eyeDef.sclera && <path d={eyeDef.sclera} fill="#FFF" stroke={strokeColor} strokeWidth={2} />}
              
              {/* Pupils */}
              {eyeDef.pupil && <path d={eyeDef.pupil} fill="#000" />}
              {/* Eye Shine Glint for Life */}
              {eyeDef.highlight && (
                 <>
                  <circle cx="-31" cy="-6" r="1.5" fill="white" opacity="0.9" />
                  <circle cx="29" cy="-6" r="1.5" fill="white" opacity="0.9" />
                 </>
              )}
              
              {/* Lids / Details */}
              {eyeDef.lid && <path d={eyeDef.lid} fill="none" stroke={strokeColor} strokeWidth={2} />}
            </g>

            {/* Eyebrows - Moved further up (-32) relative to eyes */}
            <g transform="translate(0, -32)"> 
               <path d={BROWS[eyebrowsId]} fill={BROWS[eyebrowsId].includes('Z') ? colors.hair : 'none'} stroke={colors.hair} strokeWidth={3.5} strokeLinecap="round" />
            </g>

            {/* Glasses - Matched to Eye Position */}
            {glassesId !== 0 && (
              <g transform={`translate(0, -12) scale(${scale.eyes * 1.1})`}>
                <path d={GLASSES[glassesId || 0]} fill="rgba(200,240,255,0.4)" stroke="#000" strokeWidth={2} />
              </g>
            )}

            {/* Nose - Centered (5) - slightly lower than 0 */}
            <g transform="translate(0, 5)">
              <path d={NOSES[noseId]} fill={colors.skin} stroke={strokeColor} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
            </g>

            {/* MOUTH - Moved closer to nose (-16) to avoid large gap */}
            <g transform={`translate(0, -16) scale(${scale.mouth})`}>
               <path 
                 d={mouthDef.main} 
                 fill={mouthDef.style === 'line' ? 'none' : '#3e2723'} 
                 stroke={strokeColor} 
                 strokeWidth={2.5} 
                 strokeLinecap="round" 
                 strokeLinejoin="round" 
               />
               {mouthDef.teeth && (
                 <path d={mouthDef.teeth} fill="#FFF" stroke="none" />
               )}
               {mouthDef.tongue && (
                 <path d={mouthDef.tongue} fill="#e57373" stroke="none" />
               )}
               {/* Re-stroke teeth/tongue internal lines if needed */}
               {mouthDef.teeth && <path d={mouthDef.teeth} fill="none" stroke={strokeColor} strokeWidth={1} />}
            </g>
          </g>

          {/* Front Hair (Bangs) - Top Layer */}
          <g transform={`scale(${scale.hair})`}>
             <path d={HAIR_FRONT[hairFrontId]} fill={colors.hair} stroke={strokeColor} strokeWidth={strokeWidth} strokeLinejoin="round" />
          </g>

          {/* Hats */}
          {hatId !== 0 && (
             <g transform="translate(0, -10)">
               <path d={HATS[hatId || 0]} fill={colors.detail} stroke={strokeColor} strokeWidth={strokeWidth} />
             </g>
          )}
        </g>

      </g>
    </svg>
  );
});

export default CharacterViewer;
