/**
 * FullBodyAvatar Component - Full Body SVG Avatar Renderer
 *
 * Renders a complete full-body customizable avatar from an AvatarConfig.
 * Extended viewBox for full body rendering with arms, legs, hands, feet, and clothing.
 *
 * Layer order (back to front):
 * 1. Background
 * 2. Hair behind (for long hair styles)
 * 3. Legs (when visible)
 * 4. Feet/Shoes
 * 5. Body (torso)
 * 6. Bottoms (pants/skirts)
 * 7. Arms (behind)
 * 8. Clothing/top
 * 9. Arms (front)
 * 10. Hands
 * 11. Face (head, ears, neck)
 * 12. Face Details
 * 13. Makeup
 * 14. Nose
 * 15. Mouth
 * 16. Eyes
 * 17. Eyebrows
 * 18. Facial hair
 * 19. Hair (top/front)
 * 20. Accessories
 */

import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Svg, { Defs, ClipPath, Rect, G } from 'react-native-svg';
import {
  AvatarConfig,
  DEFAULT_MALE_CONFIG,
  isAvatarConfig,
  StoredAvatar,
  isStoredAvatar,
  FaceShape,
  EyeStyle,
  EyebrowStyle,
  NoseStyle,
  MouthStyle,
  HairStyle,
  HairTreatment,
  FacialHairStyle,
  AccessoryStyle,
  ClothingStyle,
  FreckleStyle,
  WrinkleStyle,
  CheekStyle,
  SkinDetail,
  EyeshadowStyle,
  EyelinerStyle,
  LipstickStyle,
  BlushStyle,
  BodyType,
  ArmPose,
  LegPose,
  HandGesture,
  BottomStyle,
  ShoeStyle,
} from './types';
import { Face, Eyes, Hair, HairBehind, Nose, Mouth, Eyebrows, FaceDetails, Makeup } from './parts';
import { adjustBrightness } from './utils';
import { Body } from './parts/Body';
import { Arms, getWristPositions } from './parts/Arms';
import { Legs, getAnklePositions } from './parts/Legs';
import { Hands } from './parts/Hands';
import { Feet } from './parts/Feet';
import { Bottoms } from './parts/Bottoms';
import { Shoes } from './parts/Shoes';

// ============================================================================
// TYPES
// ============================================================================

type FullBodySize = 'sm' | 'md' | 'lg' | 'xl';

const FULL_BODY_SIZE_MAP: Record<FullBodySize, number> = {
  sm: 150,
  md: 200,
  lg: 300,
  xl: 400,
};

interface FullBodyAvatarProps {
  config?: AvatarConfig | StoredAvatar | null;
  size?: FullBodySize;
  customSize?: number;
  style?: ViewStyle;
  showBorder?: boolean;
  borderColor?: string;
  borderWidth?: number;
  backgroundColor?: string;
  testID?: string;
}

// ============================================================================
// HELPERS
// ============================================================================

function getConfig(input?: AvatarConfig | StoredAvatar | null): AvatarConfig {
  if (!input) return DEFAULT_MALE_CONFIG;

  if (isStoredAvatar(input)) {
    return { ...DEFAULT_MALE_CONFIG, ...input.config };
  }

  if (isAvatarConfig(input)) {
    return { ...DEFAULT_MALE_CONFIG, ...input };
  }

  return DEFAULT_MALE_CONFIG;
}

// ============================================================================
// CLOTHING RENDERER (same as Avatar.tsx but positioned for full body)
// ============================================================================

interface ClothingProps {
  type?: ClothingStyle;
  color: string;
  secondaryColor?: string;
  skinTone: string;
}

function Clothing({ type = ClothingStyle.TSHIRT, color }: ClothingProps) {
  const shadow = adjustBrightness(color, -30);
  const highlight = adjustBrightness(color, 20);

  // Simplified clothing for full body - positioned at torso area
  const clothingGradientId = `fbClothingGrad_${Math.random().toString(36).substr(2, 9)}`;

  return (
    <G>
      <Defs>
        <linearGradient id={clothingGradientId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={highlight} />
          <stop offset="40%" stopColor={color} />
          <stop offset="100%" stopColor={shadow} />
        </linearGradient>
      </Defs>
      {/* Main shirt body - positioned lower for full body view */}
      <Rect x="32" y="72" width="36" height="35" rx="3" fill={`url(#${clothingGradientId})`} />
      {/* Sleeves */}
      <Rect x="24" y="75" width="12" height="20" rx="2" fill={color} />
      <Rect x="64" y="75" width="12" height="20" rx="2" fill={color} />
      {/* Collar area */}
      <path d={`M 40 72 Q 50 78 60 72`} fill="none" stroke={shadow} strokeWidth={1} />
    </G>
  );
}

// ============================================================================
// FACIAL HAIR RENDERER
// ============================================================================

interface FacialHairProps {
  type: FacialHairStyle;
  color: string;
}

function FacialHair({ type, color }: FacialHairProps) {
  if (type === FacialHairStyle.NONE) return null;

  const shadow = adjustBrightness(color, -25);

  switch (type) {
    case FacialHairStyle.STUBBLE:
      return (
        <G opacity={0.35}>
          <ellipse cx="50" cy="64" rx="14" ry="12" fill={color} />
          <ellipse cx="33" cy="56" rx="6" ry="10" fill={color} />
          <ellipse cx="67" cy="56" rx="6" ry="10" fill={color} />
        </G>
      );

    case FacialHairStyle.FULL_BEARD:
      return (
        <G>
          <path d="M24,50 Q22,82 50,92 Q78,82 76,50 L72,55 Q50,82 28,55 Z" fill={color} />
          <path d="M30,55 Q50,70 70,55 Q50,65 30,55" fill={shadow} opacity={0.3} />
        </G>
      );

    case FacialHairStyle.MUSTACHE:
      return (
        <path d="M38,57 Q42,54 50,55.5 Q58,54 62,57 Q58,60 50,58.5 Q42,60 38,57" fill={color} />
      );

    default:
      return null;
  }
}

// ============================================================================
// ACCESSORIES RENDERER
// ============================================================================

interface AccessoriesProps {
  type: AccessoryStyle;
  color?: string;
}

function Accessories({ type, color = '#1a1a2e' }: AccessoriesProps) {
  if (type === AccessoryStyle.NONE) return null;

  switch (type) {
    case AccessoryStyle.GLASSES_ROUND:
      return (
        <G>
          <circle cx="38" cy="44" r="9" fill="none" stroke={color} strokeWidth={1.8} />
          <circle cx="62" cy="44" r="9" fill="none" stroke={color} strokeWidth={1.8} />
          <path d="M47,44 Q50,42 53,44" stroke={color} strokeWidth={1.5} fill="none" />
          <path d="M29,43 L22,41" stroke={color} strokeWidth={1.5} />
          <path d="M71,43 L78,41" stroke={color} strokeWidth={1.5} />
        </G>
      );

    case AccessoryStyle.SUNGLASSES:
      return (
        <G>
          <rect x="28" y="38" width="19" height="14" rx="3" fill="#1a1a2e" />
          <rect x="53" y="38" width="19" height="14" rx="3" fill="#1a1a2e" />
          <path d="M47,44 L53,44" stroke="#1a1a2e" strokeWidth={3} />
          <path d="M28,42 L22,40" stroke="#1a1a2e" strokeWidth={2.5} />
          <path d="M72,42 L78,40" stroke="#1a1a2e" strokeWidth={2.5} />
        </G>
      );

    default:
      return null;
  }
}

// ============================================================================
// MAIN FULL BODY AVATAR COMPONENT
// ============================================================================

export function FullBodyAvatar({
  config: inputConfig,
  size = 'md',
  customSize,
  style,
  showBorder = false,
  borderColor = '#e0e0e0',
  borderWidth = 2,
  backgroundColor = '#f0f0f0',
  testID,
}: FullBodyAvatarProps) {
  const config = getConfig(inputConfig);
  const pixelSize = customSize || FULL_BODY_SIZE_MAP[size];

  // Get body-related config with defaults
  const bodyType = config.bodyType || BodyType.AVERAGE;
  const armPose = config.armPose || ArmPose.DOWN;
  const legPose = config.legPose || LegPose.STANDING;
  const leftHandGesture = config.leftHandGesture || HandGesture.OPEN;
  const rightHandGesture = config.rightHandGesture || HandGesture.OPEN;
  const bottomStyle = config.bottomStyle || BottomStyle.JEANS;
  const bottomColor = config.bottomColor || '#1a237e';
  const shoeStyle = config.shoeStyle || ShoeStyle.SNEAKERS;
  const shoeColor = config.shoeColor || '#f5f5f5';

  // Get wrist and ankle positions for hands and feet
  const wristPositions = getWristPositions(armPose, bodyType);
  const anklePositions = getAnklePositions(legPose, bodyType);

  // Determine eyebrow color (defaults to hair color)
  const eyebrowColor = config.eyebrowColor || config.hairColor;

  // Determine if hair should render behind face
  const isLongHair = [
    HairStyle.LONG_STRAIGHT,
    HairStyle.LONG_WAVY,
    HairStyle.LONG_CURLY,
    HairStyle.LONG_BRAIDS,
    HairStyle.LONG_LAYERS,
    HairStyle.AFRO,
    HairStyle.LOCS,
    HairStyle.BOX_BRAIDS,
    HairStyle.HIJAB,
    HairStyle.MEDIUM_STRAIGHT,
    HairStyle.MEDIUM_CURLY,
    HairStyle.MEDIUM_BOB,
  ].includes(config.hairStyle as HairStyle);

  // Calculate aspect ratio for full body (taller than wide)
  const aspectRatio = 200 / 100; // Height / Width of viewBox
  const width = pixelSize;
  const height = pixelSize * aspectRatio;

  return (
    <View
      style={[
        styles.container,
        {
          width,
          height,
          borderRadius: 10,
          borderWidth: showBorder ? borderWidth : 0,
          borderColor: showBorder ? borderColor : 'transparent',
          backgroundColor,
        },
        style,
      ]}
      testID={testID}
    >
      <Svg
        width={width}
        height={height}
        viewBox="0 0 100 200"
        preserveAspectRatio="xMidYMid meet"
      >
        <Defs>
          <ClipPath id="fullBodyClip">
            <Rect x="0" y="0" width="100" height="200" rx="5" />
          </ClipPath>
        </Defs>

        <G clipPath="url(#fullBodyClip)">
          {/* 1. Background */}
          <Rect x="0" y="0" width="100" height="200" fill={backgroundColor} />

          {/* 2. Hair behind (for long hair styles) */}
          {isLongHair && (
            <HairBehind
              style={config.hairStyle as HairStyle}
              hairColor={config.hairColor}
              hairTreatment={config.hairTreatment as HairTreatment}
              hairSecondaryColor={config.hairSecondaryColor}
            />
          )}

          {/* 3. Legs */}
          <Legs
            pose={legPose}
            bodyType={bodyType}
            skinTone={config.skinTone}
          />

          {/* 4. Feet or Shoes */}
          {shoeStyle === ShoeStyle.BAREFOOT || shoeStyle === ShoeStyle.NONE ? (
            <Feet
              skinTone={config.skinTone}
              leftAnkle={anklePositions.left}
              rightAnkle={anklePositions.right}
              legPose={legPose}
            />
          ) : (
            <Shoes
              style={shoeStyle}
              color={shoeColor}
              leftAnkle={anklePositions.left}
              rightAnkle={anklePositions.right}
              legPose={legPose}
            />
          )}

          {/* 5. Body (torso - skin) */}
          <Body
            bodyType={bodyType}
            skinTone={config.skinTone}
          />

          {/* 6. Bottoms (pants/skirts) */}
          <Bottoms
            style={bottomStyle}
            bodyType={bodyType}
            legPose={legPose}
            color={bottomColor}
          />

          {/* 7-8. Arms (behind body for some poses) */}
          {armPose === ArmPose.CROSSED && (
            <Arms
              pose={armPose}
              bodyType={bodyType}
              skinTone={config.skinTone}
            />
          )}

          {/* 9. Clothing/top */}
          <Clothing
            type={config.clothing as ClothingStyle}
            color={config.clothingColor || '#3f51b5'}
            secondaryColor={config.clothingSecondaryColor}
            skinTone={config.skinTone}
          />

          {/* 10. Arms (front for most poses) */}
          {armPose !== ArmPose.CROSSED && (
            <Arms
              pose={armPose}
              bodyType={bodyType}
              skinTone={config.skinTone}
            />
          )}

          {/* 11. Hands */}
          <Hands
            leftGesture={leftHandGesture}
            rightGesture={rightHandGesture}
            skinTone={config.skinTone}
            leftPosition={wristPositions.left}
            rightPosition={wristPositions.right}
          />

          {/* 12. Face (head, ears, neck) */}
          <Face
            shape={config.faceShape as FaceShape}
            skinTone={config.skinTone}
          />

          {/* 13. Face Details */}
          <FaceDetails
            skinTone={config.skinTone}
            freckles={config.freckles as FreckleStyle}
            wrinkles={config.wrinkles as WrinkleStyle}
            cheekStyle={config.cheekStyle as CheekStyle}
            skinDetail={config.skinDetail as SkinDetail}
          />

          {/* 14. Blush */}
          {config.blushStyle && config.blushStyle !== BlushStyle.NONE && (
            <Makeup
              blushStyle={config.blushStyle as BlushStyle}
              blushColor={config.blushColor}
              skinTone={config.skinTone}
            />
          )}

          {/* 15. Nose */}
          <Nose
            style={config.noseStyle as NoseStyle}
            skinTone={config.skinTone}
          />

          {/* 16. Eye Makeup */}
          {(config.eyeshadowStyle && config.eyeshadowStyle !== EyeshadowStyle.NONE) ||
           (config.eyelinerStyle && config.eyelinerStyle !== EyelinerStyle.NONE) ? (
            <Makeup
              eyeshadowStyle={config.eyeshadowStyle as EyeshadowStyle}
              eyeshadowColor={config.eyeshadowColor}
              eyelinerStyle={config.eyelinerStyle as EyelinerStyle}
              eyelinerColor={config.eyelinerColor}
            />
          ) : null}

          {/* 17. Mouth */}
          <Mouth
            style={config.mouthStyle as MouthStyle}
            lipColor={config.lipColor}
          />

          {/* 18. Lipstick */}
          {config.lipstickStyle && config.lipstickStyle !== LipstickStyle.NONE && (
            <Makeup
              lipstickStyle={config.lipstickStyle as LipstickStyle}
              lipstickColor={config.lipstickColor}
            />
          )}

          {/* 19. Eyes */}
          <Eyes
            style={config.eyeStyle as EyeStyle}
            eyeColor={config.eyeColor}
          />

          {/* 20. Eyebrows */}
          <Eyebrows
            style={config.eyebrowStyle as EyebrowStyle}
            eyebrowColor={eyebrowColor}
          />

          {/* 21. Facial hair */}
          {config.facialHair && config.facialHair !== FacialHairStyle.NONE && (
            <FacialHair
              type={config.facialHair as FacialHairStyle}
              color={config.facialHairColor || config.hairColor}
            />
          )}

          {/* 22. Hair (top/front) */}
          <Hair
            style={config.hairStyle as HairStyle}
            hairColor={config.hairColor}
            hairTreatment={config.hairTreatment as HairTreatment}
            hairSecondaryColor={config.hairSecondaryColor}
          />

          {/* 23. Accessories */}
          {config.accessory && config.accessory !== AccessoryStyle.NONE && (
            <Accessories
              type={config.accessory as AccessoryStyle}
              color={config.accessoryColor}
            />
          )}
        </G>
      </Svg>
    </View>
  );
}

// ============================================================================
// STYLES
// ============================================================================

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
});

export default FullBodyAvatar;
