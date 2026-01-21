/**
 * Legs Component - Leg rendering with 4 pose variations
 * Renders left and right legs based on pose and body type
 */

import React from 'react';
import { G, Path, Ellipse, Defs, LinearGradient, Stop } from 'react-native-svg';
import { LegPose, BodyType, SvgPartProps } from '../types';
import { adjustBrightness, useGradientIds } from '../utils';

type LegsGradientIds = {
  leftLegGradient: string;
  rightLegGradient: string;
};

interface LegsProps extends SvgPartProps {
  pose: LegPose;
  bodyType: BodyType;
  skinTone: string;
}

interface LegDimensions {
  thighLength: number;
  calfLength: number;
  thighWidth: number;
  calfWidth: number;
  hipWidth: number;
}

function getLegDimensions(bodyType: BodyType): LegDimensions {
  switch (bodyType) {
    case BodyType.SLIM:
      return { thighLength: 28, calfLength: 26, thighWidth: 7, calfWidth: 5, hipWidth: 26 };
    case BodyType.ATHLETIC:
      return { thighLength: 30, calfLength: 28, thighWidth: 9, calfWidth: 6, hipWidth: 32 };
    case BodyType.CURVY:
      return { thighLength: 28, calfLength: 26, thighWidth: 10, calfWidth: 6, hipWidth: 40 };
    case BodyType.PLUS_SIZE:
      return { thighLength: 28, calfLength: 26, thighWidth: 12, calfWidth: 8, hipWidth: 42 };
    case BodyType.MUSCULAR:
      return { thighLength: 30, calfLength: 28, thighWidth: 11, calfWidth: 7, hipWidth: 36 };
    case BodyType.AVERAGE:
    default:
      return { thighLength: 28, calfLength: 26, thighWidth: 8, calfWidth: 5.5, hipWidth: 32 };
  }
}

interface LegPath {
  left: string;
  right: string;
  leftKnee: { x: number; y: number };
  rightKnee: { x: number; y: number };
  leftAnkle: { x: number; y: number };
  rightAnkle: { x: number; y: number };
}

function getLegPaths(pose: LegPose, dims: LegDimensions): LegPath {
  const hipY = 122;
  const centerX = 50;
  const leftHipX = centerX - dims.hipWidth / 4;
  const rightHipX = centerX + dims.hipWidth / 4;

  switch (pose) {
    case LegPose.CROSSED:
      return {
        left: `
          M ${leftHipX - dims.thighWidth / 2} ${hipY}
          Q ${leftHipX - 2} ${hipY + dims.thighLength / 2} ${leftHipX + 5} ${hipY + dims.thighLength}
          Q ${leftHipX + 8} ${hipY + dims.thighLength + dims.calfLength / 2} ${leftHipX + 3} ${hipY + dims.thighLength + dims.calfLength}
          L ${leftHipX + 3 + dims.calfWidth} ${hipY + dims.thighLength + dims.calfLength}
          Q ${leftHipX + 8 + dims.calfWidth} ${hipY + dims.thighLength + dims.calfLength / 2} ${leftHipX + 5 + dims.thighWidth} ${hipY + dims.thighLength}
          Q ${leftHipX - 2 + dims.thighWidth} ${hipY + dims.thighLength / 2} ${leftHipX + dims.thighWidth / 2} ${hipY}
          Z
        `,
        right: `
          M ${rightHipX - dims.thighWidth / 2} ${hipY}
          Q ${rightHipX + 2} ${hipY + dims.thighLength / 2} ${rightHipX - 5} ${hipY + dims.thighLength}
          Q ${rightHipX - 8} ${hipY + dims.thighLength + dims.calfLength / 2} ${rightHipX - 3} ${hipY + dims.thighLength + dims.calfLength}
          L ${rightHipX - 3 - dims.calfWidth} ${hipY + dims.thighLength + dims.calfLength}
          Q ${rightHipX - 8 - dims.calfWidth} ${hipY + dims.thighLength + dims.calfLength / 2} ${rightHipX - 5 - dims.thighWidth} ${hipY + dims.thighLength}
          Q ${rightHipX + 2 - dims.thighWidth} ${hipY + dims.thighLength / 2} ${rightHipX + dims.thighWidth / 2} ${hipY}
          Z
        `,
        leftKnee: { x: leftHipX + 5, y: hipY + dims.thighLength },
        rightKnee: { x: rightHipX - 5, y: hipY + dims.thighLength },
        leftAnkle: { x: leftHipX + 3, y: hipY + dims.thighLength + dims.calfLength },
        rightAnkle: { x: rightHipX - 3, y: hipY + dims.thighLength + dims.calfLength },
      };

    case LegPose.WIDE:
      const wideOffset = 8;
      return {
        left: `
          M ${leftHipX - dims.thighWidth / 2} ${hipY}
          Q ${leftHipX - wideOffset - 2} ${hipY + dims.thighLength / 2} ${leftHipX - wideOffset} ${hipY + dims.thighLength}
          Q ${leftHipX - wideOffset - 2} ${hipY + dims.thighLength + dims.calfLength / 2} ${leftHipX - wideOffset + 2} ${hipY + dims.thighLength + dims.calfLength}
          L ${leftHipX - wideOffset + 2 + dims.calfWidth} ${hipY + dims.thighLength + dims.calfLength}
          Q ${leftHipX - wideOffset - 2 + dims.thighWidth} ${hipY + dims.thighLength + dims.calfLength / 2} ${leftHipX - wideOffset + dims.thighWidth} ${hipY + dims.thighLength}
          Q ${leftHipX - wideOffset - 2 + dims.thighWidth} ${hipY + dims.thighLength / 2} ${leftHipX + dims.thighWidth / 2} ${hipY}
          Z
        `,
        right: `
          M ${rightHipX - dims.thighWidth / 2} ${hipY}
          Q ${rightHipX + wideOffset + 2} ${hipY + dims.thighLength / 2} ${rightHipX + wideOffset} ${hipY + dims.thighLength}
          Q ${rightHipX + wideOffset + 2} ${hipY + dims.thighLength + dims.calfLength / 2} ${rightHipX + wideOffset - 2} ${hipY + dims.thighLength + dims.calfLength}
          L ${rightHipX + wideOffset - 2 - dims.calfWidth} ${hipY + dims.thighLength + dims.calfLength}
          Q ${rightHipX + wideOffset + 2 - dims.thighWidth} ${hipY + dims.thighLength + dims.calfLength / 2} ${rightHipX + wideOffset - dims.thighWidth} ${hipY + dims.thighLength}
          Q ${rightHipX + wideOffset + 2 - dims.thighWidth} ${hipY + dims.thighLength / 2} ${rightHipX + dims.thighWidth / 2} ${hipY}
          Z
        `,
        leftKnee: { x: leftHipX - wideOffset, y: hipY + dims.thighLength },
        rightKnee: { x: rightHipX + wideOffset, y: hipY + dims.thighLength },
        leftAnkle: { x: leftHipX - wideOffset + 2, y: hipY + dims.thighLength + dims.calfLength },
        rightAnkle: { x: rightHipX + wideOffset - 2, y: hipY + dims.thighLength + dims.calfLength },
      };

    case LegPose.SITTING:
      return {
        left: `
          M ${leftHipX - dims.thighWidth / 2} ${hipY}
          Q ${leftHipX - 10} ${hipY + 5} ${leftHipX - 20} ${hipY + 8}
          Q ${leftHipX - 25} ${hipY + 10} ${leftHipX - 28} ${hipY + 15}
          L ${leftHipX - 28} ${hipY + 15 + dims.thighWidth}
          Q ${leftHipX - 25} ${hipY + 10 + dims.thighWidth} ${leftHipX - 20} ${hipY + 8 + dims.thighWidth}
          Q ${leftHipX - 10} ${hipY + 5 + dims.thighWidth} ${leftHipX + dims.thighWidth / 2} ${hipY}
          Z
        `,
        right: `
          M ${rightHipX - dims.thighWidth / 2} ${hipY}
          Q ${rightHipX + 10} ${hipY + 5} ${rightHipX + 20} ${hipY + 8}
          Q ${rightHipX + 25} ${hipY + 10} ${rightHipX + 28} ${hipY + 15}
          L ${rightHipX + 28} ${hipY + 15 + dims.thighWidth}
          Q ${rightHipX + 25} ${hipY + 10 + dims.thighWidth} ${rightHipX + 20} ${hipY + 8 + dims.thighWidth}
          Q ${rightHipX + 10} ${hipY + 5 + dims.thighWidth} ${rightHipX + dims.thighWidth / 2} ${hipY}
          Z
        `,
        leftKnee: { x: leftHipX - 28, y: hipY + 15 },
        rightKnee: { x: rightHipX + 28, y: hipY + 15 },
        leftAnkle: { x: leftHipX - 35, y: hipY + 25 },
        rightAnkle: { x: rightHipX + 35, y: hipY + 25 },
      };

    case LegPose.STANDING:
    default:
      return {
        left: `
          M ${leftHipX - dims.thighWidth / 2} ${hipY}
          Q ${leftHipX - 2} ${hipY + dims.thighLength / 2} ${leftHipX} ${hipY + dims.thighLength}
          Q ${leftHipX - 1} ${hipY + dims.thighLength + dims.calfLength / 2} ${leftHipX + 1} ${hipY + dims.thighLength + dims.calfLength}
          L ${leftHipX + 1 + dims.calfWidth} ${hipY + dims.thighLength + dims.calfLength}
          Q ${leftHipX - 1 + dims.thighWidth} ${hipY + dims.thighLength + dims.calfLength / 2} ${leftHipX + dims.thighWidth} ${hipY + dims.thighLength}
          Q ${leftHipX - 2 + dims.thighWidth} ${hipY + dims.thighLength / 2} ${leftHipX + dims.thighWidth / 2} ${hipY}
          Z
        `,
        right: `
          M ${rightHipX - dims.thighWidth / 2} ${hipY}
          Q ${rightHipX + 2} ${hipY + dims.thighLength / 2} ${rightHipX} ${hipY + dims.thighLength}
          Q ${rightHipX + 1} ${hipY + dims.thighLength + dims.calfLength / 2} ${rightHipX - 1} ${hipY + dims.thighLength + dims.calfLength}
          L ${rightHipX - 1 - dims.calfWidth} ${hipY + dims.thighLength + dims.calfLength}
          Q ${rightHipX + 1 - dims.thighWidth} ${hipY + dims.thighLength + dims.calfLength / 2} ${rightHipX - dims.thighWidth} ${hipY + dims.thighLength}
          Q ${rightHipX + 2 - dims.thighWidth} ${hipY + dims.thighLength / 2} ${rightHipX + dims.thighWidth / 2} ${hipY}
          Z
        `,
        leftKnee: { x: leftHipX, y: hipY + dims.thighLength },
        rightKnee: { x: rightHipX, y: hipY + dims.thighLength },
        leftAnkle: { x: leftHipX + 1, y: hipY + dims.thighLength + dims.calfLength },
        rightAnkle: { x: rightHipX - 1, y: hipY + dims.thighLength + dims.calfLength },
      };
  }
}

export function Legs({ pose, bodyType, skinTone, scale = 1 }: LegsProps) {
  const dims = getLegDimensions(bodyType);
  const paths = getLegPaths(pose, dims);
  const shadowColor = adjustBrightness(skinTone, -30);
  const highlightColor = adjustBrightness(skinTone, 20);

  const ids = useGradientIds<LegsGradientIds>(['leftLegGradient', 'rightLegGradient']);
  const leftGradientId = ids.leftLegGradient;
  const rightGradientId = ids.rightLegGradient;

  return (
    <G transform={`scale(${scale})`}>
      <Defs>
        <LinearGradient id={leftGradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor={shadowColor} />
          <Stop offset="30%" stopColor={skinTone} />
          <Stop offset="70%" stopColor={highlightColor} />
          <Stop offset="100%" stopColor={skinTone} />
        </LinearGradient>
        <LinearGradient id={rightGradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor={skinTone} />
          <Stop offset="30%" stopColor={highlightColor} />
          <Stop offset="70%" stopColor={skinTone} />
          <Stop offset="100%" stopColor={shadowColor} />
        </LinearGradient>
      </Defs>

      {/* Left leg */}
      <Path d={paths.left} fill={`url(#${leftGradientId})`} />
      {/* Left knee highlight/shadow */}
      <Ellipse
        cx={paths.leftKnee.x}
        cy={paths.leftKnee.y}
        rx={dims.calfWidth / 1.5}
        ry={dims.calfWidth / 2}
        fill={highlightColor}
        opacity={0.2}
      />

      {/* Right leg */}
      <Path d={paths.right} fill={`url(#${rightGradientId})`} />
      {/* Right knee highlight/shadow */}
      <Ellipse
        cx={paths.rightKnee.x}
        cy={paths.rightKnee.y}
        rx={dims.calfWidth / 1.5}
        ry={dims.calfWidth / 2}
        fill={highlightColor}
        opacity={0.2}
      />

      {/* Inner thigh shadows for depth */}
      {pose === LegPose.STANDING && (
        <G>
          <Path
            d={`M ${50 - dims.hipWidth / 8} ${122}
                Q ${50} ${140} ${50 - dims.hipWidth / 8 + 2} ${150}`}
            stroke={shadowColor}
            strokeWidth={1}
            fill="none"
            opacity={0.2}
          />
          <Path
            d={`M ${50 + dims.hipWidth / 8} ${122}
                Q ${50} ${140} ${50 + dims.hipWidth / 8 - 2} ${150}`}
            stroke={shadowColor}
            strokeWidth={1}
            fill="none"
            opacity={0.2}
          />
        </G>
      )}
    </G>
  );
}

// Export ankle positions for feet/shoe attachment
export function getAnklePositions(pose: LegPose, bodyType: BodyType) {
  const dims = getLegDimensions(bodyType);
  const paths = getLegPaths(pose, dims);
  return {
    left: paths.leftAnkle,
    right: paths.rightAnkle,
  };
}

export default Legs;
