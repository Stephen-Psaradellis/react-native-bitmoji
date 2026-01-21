/**
 * Body Component - Full body shape with body type variations
 * Renders the torso from neck to hips with proper proportions for each body type
 */

import React from 'react';
import { G, Path, Ellipse, Defs, LinearGradient, Stop } from 'react-native-svg';
import { BodyType, SvgPartProps } from '../types';
import { adjustBrightness, useGradientIds } from '../utils';

type BodyGradientIds = {
  bodyGradient: string;
  bodyShadowGradient: string;
};

interface BodyProps extends SvgPartProps {
  bodyType: BodyType;
  skinTone: string;
}

interface BodyDimensions {
  shoulderWidth: number;
  chestWidth: number;
  waistWidth: number;
  hipWidth: number;
  torsoLength: number;
  muscleDefinition: number;
}

function getBodyDimensions(bodyType: BodyType): BodyDimensions {
  switch (bodyType) {
    case BodyType.SLIM:
      return {
        shoulderWidth: 32,
        chestWidth: 28,
        waistWidth: 22,
        hipWidth: 26,
        torsoLength: 50,
        muscleDefinition: 0.1,
      };
    case BodyType.ATHLETIC:
      return {
        shoulderWidth: 40,
        chestWidth: 36,
        waistWidth: 28,
        hipWidth: 32,
        torsoLength: 52,
        muscleDefinition: 0.6,
      };
    case BodyType.CURVY:
      return {
        shoulderWidth: 34,
        chestWidth: 34,
        waistWidth: 26,
        hipWidth: 40,
        torsoLength: 50,
        muscleDefinition: 0.15,
      };
    case BodyType.PLUS_SIZE:
      return {
        shoulderWidth: 38,
        chestWidth: 40,
        waistWidth: 38,
        hipWidth: 42,
        torsoLength: 52,
        muscleDefinition: 0.1,
      };
    case BodyType.MUSCULAR:
      return {
        shoulderWidth: 44,
        chestWidth: 42,
        waistWidth: 32,
        hipWidth: 36,
        torsoLength: 54,
        muscleDefinition: 0.9,
      };
    case BodyType.AVERAGE:
    default:
      return {
        shoulderWidth: 36,
        chestWidth: 32,
        waistWidth: 26,
        hipWidth: 32,
        torsoLength: 50,
        muscleDefinition: 0.25,
      };
  }
}

export function Body({ bodyType, skinTone, scale = 1 }: BodyProps) {
  const dims = getBodyDimensions(bodyType);
  const shadowColor = adjustBrightness(skinTone, -30);
  const deepShadow = adjustBrightness(skinTone, -45);
  const highlightColor = adjustBrightness(skinTone, 20);

  const centerX = 50;
  const neckY = 72;
  const hipY = neckY + dims.torsoLength;

  // Use stable gradient IDs for consistent rendering
  const ids = useGradientIds<BodyGradientIds>(['bodyGradient', 'bodyShadowGradient']);
  const gradientId = ids.bodyGradient;
  const shadowGradientId = ids.bodyShadowGradient;

  // Calculate key points for the body outline
  const leftShoulder = centerX - dims.shoulderWidth / 2;
  const rightShoulder = centerX + dims.shoulderWidth / 2;
  const leftChest = centerX - dims.chestWidth / 2;
  const rightChest = centerX + dims.chestWidth / 2;
  const leftWaist = centerX - dims.waistWidth / 2;
  const rightWaist = centerX + dims.waistWidth / 2;
  const leftHip = centerX - dims.hipWidth / 2;
  const rightHip = centerX + dims.hipWidth / 2;

  const shoulderY = neckY + 8;
  const chestY = neckY + 18;
  const waistY = neckY + 35;

  // Main body path
  const bodyPath = `
    M ${centerX - 10} ${neckY}
    Q ${leftShoulder - 2} ${neckY + 2} ${leftShoulder} ${shoulderY}
    Q ${leftChest - 2} ${chestY - 5} ${leftChest} ${chestY}
    Q ${leftWaist - 2} ${waistY - 8} ${leftWaist} ${waistY}
    Q ${leftHip - 2} ${hipY - 8} ${leftHip} ${hipY}
    L ${rightHip} ${hipY}
    Q ${rightHip + 2} ${hipY - 8} ${rightWaist} ${waistY}
    Q ${rightWaist + 2} ${waistY - 8} ${rightChest} ${chestY}
    Q ${rightChest + 2} ${chestY - 5} ${rightShoulder} ${shoulderY}
    Q ${rightShoulder + 2} ${neckY + 2} ${centerX + 10} ${neckY}
    Z
  `;

  return (
    <G transform={`scale(${scale})`}>
      <Defs>
        <LinearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor={shadowColor} />
          <Stop offset="25%" stopColor={skinTone} />
          <Stop offset="50%" stopColor={highlightColor} />
          <Stop offset="75%" stopColor={skinTone} />
          <Stop offset="100%" stopColor={shadowColor} />
        </LinearGradient>
        <LinearGradient id={shadowGradientId} x1="50%" y1="0%" x2="50%" y2="100%">
          <Stop offset="0%" stopColor={shadowColor} />
          <Stop offset="20%" stopColor={skinTone} />
          <Stop offset="100%" stopColor={skinTone} />
        </LinearGradient>
      </Defs>

      {/* Main body shape */}
      <Path d={bodyPath} fill={`url(#${gradientId})`} />

      {/* Neck shadow at the base */}
      <Path
        d={`M ${centerX - 10} ${neckY}
            Q ${centerX} ${neckY + 4} ${centerX + 10} ${neckY}
            Q ${centerX} ${neckY + 8} ${centerX - 10} ${neckY}`}
        fill={deepShadow}
        opacity={0.3}
      />

      {/* Collarbone shadows */}
      <Path
        d={`M ${leftShoulder + 5} ${shoulderY - 2}
            Q ${centerX - 5} ${shoulderY + 2} ${centerX} ${shoulderY - 2}`}
        stroke={shadowColor}
        strokeWidth={1.5}
        fill="none"
        opacity={0.25}
      />
      <Path
        d={`M ${centerX} ${shoulderY - 2}
            Q ${centerX + 5} ${shoulderY + 2} ${rightShoulder - 5} ${shoulderY - 2}`}
        stroke={shadowColor}
        strokeWidth={1.5}
        fill="none"
        opacity={0.25}
      />

      {/* Muscle definition based on body type */}
      {dims.muscleDefinition > 0.3 && (
        <G>
          {/* Chest definition */}
          <Path
            d={`M ${centerX - 8} ${chestY - 2}
                Q ${centerX - 12} ${chestY + 4} ${centerX - 6} ${chestY + 8}`}
            stroke={shadowColor}
            strokeWidth={1}
            fill="none"
            opacity={dims.muscleDefinition * 0.4}
          />
          <Path
            d={`M ${centerX + 8} ${chestY - 2}
                Q ${centerX + 12} ${chestY + 4} ${centerX + 6} ${chestY + 8}`}
            stroke={shadowColor}
            strokeWidth={1}
            fill="none"
            opacity={dims.muscleDefinition * 0.4}
          />

          {/* Abs definition for muscular/athletic */}
          {dims.muscleDefinition > 0.5 && (
            <G>
              <Path
                d={`M ${centerX} ${chestY + 10} L ${centerX} ${waistY + 5}`}
                stroke={shadowColor}
                strokeWidth={0.8}
                fill="none"
                opacity={dims.muscleDefinition * 0.3}
              />
              {/* Horizontal ab lines */}
              <Path
                d={`M ${centerX - 6} ${chestY + 15} Q ${centerX} ${chestY + 16} ${centerX + 6} ${chestY + 15}`}
                stroke={shadowColor}
                strokeWidth={0.6}
                fill="none"
                opacity={dims.muscleDefinition * 0.25}
              />
              <Path
                d={`M ${centerX - 5} ${chestY + 22} Q ${centerX} ${chestY + 23} ${centerX + 5} ${chestY + 22}`}
                stroke={shadowColor}
                strokeWidth={0.6}
                fill="none"
                opacity={dims.muscleDefinition * 0.25}
              />
            </G>
          )}
        </G>
      )}

      {/* Side body shadows for depth */}
      <Path
        d={`M ${leftShoulder} ${shoulderY}
            Q ${leftChest - 3} ${chestY} ${leftWaist - 1} ${waistY}
            Q ${leftHip - 1} ${hipY - 5} ${leftHip} ${hipY}
            L ${leftHip + 4} ${hipY}
            Q ${leftWaist + 2} ${waistY} ${leftChest + 2} ${chestY}
            Q ${leftShoulder + 4} ${shoulderY} ${leftShoulder} ${shoulderY}`}
        fill={shadowColor}
        opacity={0.2}
      />
      <Path
        d={`M ${rightShoulder} ${shoulderY}
            Q ${rightChest + 3} ${chestY} ${rightWaist + 1} ${waistY}
            Q ${rightHip + 1} ${hipY - 5} ${rightHip} ${hipY}
            L ${rightHip - 4} ${hipY}
            Q ${rightWaist - 2} ${waistY} ${rightChest - 2} ${chestY}
            Q ${rightShoulder - 4} ${shoulderY} ${rightShoulder} ${shoulderY}`}
        fill={shadowColor}
        opacity={0.2}
      />

      {/* Chest highlight */}
      <Ellipse
        cx={centerX}
        cy={chestY}
        rx={8}
        ry={5}
        fill={highlightColor}
        opacity={0.15}
      />

      {/* Navel */}
      <Ellipse
        cx={centerX}
        cy={waistY + 8}
        rx={1.5}
        ry={2}
        fill={deepShadow}
        opacity={0.4}
      />
    </G>
  );
}

export default Body;
