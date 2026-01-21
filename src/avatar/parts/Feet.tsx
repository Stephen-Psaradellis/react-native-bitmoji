/**
 * Feet Component - Bare feet base for shoe attachment
 * Renders left and right feet that match ankle positions
 */

import React from 'react';
import { G, Path, Ellipse, Defs, LinearGradient, Stop } from 'react-native-svg';
import { LegPose, SvgPartProps } from '../types';
import { adjustBrightness, useGradientIds } from '../utils';

type FeetGradientIds = {
  leftFootGradient: string;
  rightFootGradient: string;
};

interface FeetProps extends SvgPartProps {
  skinTone: string;
  leftAnkle: { x: number; y: number };
  rightAnkle: { x: number; y: number };
  legPose: LegPose;
}

interface FootPaths {
  outline: string;
  toes: string[];
  heel: string;
  arch: string;
}

function getFootPaths(isLeft: boolean, pose: LegPose): FootPaths {
  const flip = isLeft ? 1 : -1;

  // Different foot orientations based on leg pose
  switch (pose) {
    case LegPose.SITTING:
      // Feet pointing forward/down when sitting
      return {
        outline: `
          M ${-3 * flip} 0
          L ${-4 * flip} 8
          Q ${-3 * flip} 12 ${0} 13
          Q ${4 * flip} 12 ${5 * flip} 8
          L ${4 * flip} 0
          Q ${2 * flip} -1 ${0} -1
          Q ${-2 * flip} -1 ${-3 * flip} 0
          Z
        `,
        toes: [
          `M ${-2 * flip} 12 Q ${-2 * flip} 14 ${-1 * flip} 14 Q ${0} 13 ${0} 12`,
          `M ${0} 12 Q ${0} 15 ${1 * flip} 15 Q ${2 * flip} 14 ${2 * flip} 12`,
          `M ${2 * flip} 11 Q ${2 * flip} 14 ${3 * flip} 14 Q ${4 * flip} 13 ${4 * flip} 11`,
        ],
        heel: `M ${-3 * flip} 2 Q ${-4 * flip} 4 ${-3 * flip} 6`,
        arch: `M ${3 * flip} 4 Q ${4 * flip} 6 ${3 * flip} 8`,
      };

    case LegPose.CROSSED:
    case LegPose.WIDE:
    case LegPose.STANDING:
    default:
      // Side view feet for standing poses
      return {
        outline: `
          M ${-3 * flip} 0
          Q ${-4 * flip} 2 ${-3 * flip} 4
          L ${-4 * flip} 5
          Q ${-2 * flip} 8 ${4 * flip} 8
          Q ${8 * flip} 7 ${10 * flip} 5
          Q ${10 * flip} 3 ${8 * flip} 2
          L ${4 * flip} 0
          Q ${1 * flip} -1 ${-3 * flip} 0
          Z
        `,
        toes: [
          `M ${7 * flip} 4 Q ${9 * flip} 4 ${10 * flip} 5 Q ${9 * flip} 6 ${8 * flip} 5`,
          `M ${5 * flip} 6 Q ${7 * flip} 7 ${8 * flip} 7 Q ${7 * flip} 8 ${6 * flip} 7`,
          `M ${3 * flip} 7 Q ${5 * flip} 8 ${6 * flip} 8 Q ${5 * flip} 9 ${4 * flip} 8`,
          `M ${1 * flip} 7 Q ${3 * flip} 8 ${4 * flip} 8 Q ${3 * flip} 9 ${2 * flip} 8`,
          `M ${-1 * flip} 7 Q ${1 * flip} 8 ${2 * flip} 8 Q ${1 * flip} 9 ${0} 8`,
        ],
        heel: `M ${-3 * flip} 2 Q ${-5 * flip} 3 ${-4 * flip} 5`,
        arch: `M ${-2 * flip} 6 Q ${0} 7 ${2 * flip} 7`,
      };
  }
}

interface SingleFootProps {
  skinTone: string;
  position: { x: number; y: number };
  isLeft: boolean;
  pose: LegPose;
  gradientId: string;
}

function SingleFoot({ skinTone, position, isLeft, pose, gradientId }: SingleFootProps) {
  const paths = getFootPaths(isLeft, pose);
  const shadowColor = adjustBrightness(skinTone, -25);
  const highlightColor = adjustBrightness(skinTone, 15);

  return (
    <G transform={`translate(${position.x}, ${position.y})`}>
      {/* Main foot shape */}
      <Path d={paths.outline} fill={`url(#${gradientId})`} />

      {/* Heel shadow */}
      <Path d={paths.heel} stroke={shadowColor} strokeWidth={1.5} fill="none" opacity={0.3} />

      {/* Arch shadow */}
      <Path d={paths.arch} stroke={shadowColor} strokeWidth={1} fill="none" opacity={0.2} />

      {/* Toes */}
      {paths.toes.map((toePath, index) => (
        <G key={index}>
          <Path d={toePath} fill={skinTone} stroke={shadowColor} strokeWidth={0.3} opacity={0.9} />
        </G>
      ))}

      {/* Ankle bone highlight */}
      <Ellipse
        cx={isLeft ? -2 : 2}
        cy={1}
        rx={1.5}
        ry={1}
        fill={highlightColor}
        opacity={0.25}
      />

      {/* Top of foot highlight */}
      <Ellipse
        cx={isLeft ? 2 : -2}
        cy={3}
        rx={3}
        ry={1.5}
        fill={highlightColor}
        opacity={0.15}
      />
    </G>
  );
}

export function Feet({ skinTone, leftAnkle, rightAnkle, legPose, scale = 1 }: FeetProps) {
  const highlightColor = adjustBrightness(skinTone, 15);
  const shadowColor = adjustBrightness(skinTone, -20);

  // Use stable gradient IDs for consistent rendering
  const ids = useGradientIds<FeetGradientIds>(['leftFootGradient', 'rightFootGradient']);
  const leftGradientId = ids.leftFootGradient;
  const rightGradientId = ids.rightFootGradient;

  return (
    <G transform={`scale(${scale})`}>
      <Defs>
        <LinearGradient id={leftGradientId} x1="0%" y1="0%" x2="100%" y2="50%">
          <Stop offset="0%" stopColor={shadowColor} />
          <Stop offset="30%" stopColor={skinTone} />
          <Stop offset="60%" stopColor={highlightColor} />
          <Stop offset="100%" stopColor={skinTone} />
        </LinearGradient>
        <LinearGradient id={rightGradientId} x1="100%" y1="0%" x2="0%" y2="50%">
          <Stop offset="0%" stopColor={shadowColor} />
          <Stop offset="30%" stopColor={skinTone} />
          <Stop offset="60%" stopColor={highlightColor} />
          <Stop offset="100%" stopColor={skinTone} />
        </LinearGradient>
      </Defs>

      {/* Left foot */}
      <SingleFoot
        skinTone={skinTone}
        position={leftAnkle}
        isLeft={true}
        pose={legPose}
        gradientId={leftGradientId}
      />

      {/* Right foot */}
      <SingleFoot
        skinTone={skinTone}
        position={rightAnkle}
        isLeft={false}
        pose={legPose}
        gradientId={rightGradientId}
      />
    </G>
  );
}

export default Feet;
