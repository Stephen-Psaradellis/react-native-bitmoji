/**
 * Arms Component - Arm rendering with 7 pose variations
 * Renders left and right arms based on pose, integrating with body type
 */

import React from 'react';
import { G, Path, Ellipse, Defs, LinearGradient, Stop } from 'react-native-svg';
import { ArmPose, BodyType, SvgPartProps } from '../types';
import { adjustBrightness, useGradientIds } from '../utils';

type ArmsGradientIds = {
  leftArmGradient: string;
  rightArmGradient: string;
};

interface ArmsProps extends SvgPartProps {
  pose: ArmPose;
  bodyType: BodyType;
  skinTone: string;
}

interface ArmDimensions {
  upperArmLength: number;
  lowerArmLength: number;
  armWidth: number;
}

function getArmDimensions(bodyType: BodyType): ArmDimensions {
  switch (bodyType) {
    case BodyType.SLIM:
      return { upperArmLength: 22, lowerArmLength: 20, armWidth: 5 };
    case BodyType.ATHLETIC:
      return { upperArmLength: 24, lowerArmLength: 22, armWidth: 7 };
    case BodyType.CURVY:
      return { upperArmLength: 22, lowerArmLength: 20, armWidth: 6 };
    case BodyType.PLUS_SIZE:
      return { upperArmLength: 22, lowerArmLength: 20, armWidth: 8 };
    case BodyType.MUSCULAR:
      return { upperArmLength: 25, lowerArmLength: 23, armWidth: 9 };
    case BodyType.AVERAGE:
    default:
      return { upperArmLength: 23, lowerArmLength: 21, armWidth: 6 };
  }
}

interface ArmPath {
  left: string;
  right: string;
  leftElbow: { x: number; y: number };
  rightElbow: { x: number; y: number };
  leftWrist: { x: number; y: number };
  rightWrist: { x: number; y: number };
}

function getArmPaths(pose: ArmPose, dims: ArmDimensions): ArmPath {
  const shoulderY = 80;
  const leftShoulderX = 32;
  const rightShoulderX = 68;
  const w = dims.armWidth;

  switch (pose) {
    case ArmPose.HIPS:
      return {
        left: `
          M ${leftShoulderX} ${shoulderY}
          Q ${leftShoulderX - 8} ${shoulderY + 12} ${leftShoulderX - 12} ${shoulderY + 20}
          Q ${leftShoulderX - 14} ${shoulderY + 25} ${leftShoulderX - 8} ${shoulderY + 35}
          L ${leftShoulderX - 8 + w} ${shoulderY + 35}
          Q ${leftShoulderX - 14 + w} ${shoulderY + 25} ${leftShoulderX - 12 + w} ${shoulderY + 20}
          Q ${leftShoulderX - 8 + w} ${shoulderY + 12} ${leftShoulderX + w} ${shoulderY}
          Z
        `,
        right: `
          M ${rightShoulderX} ${shoulderY}
          Q ${rightShoulderX + 8} ${shoulderY + 12} ${rightShoulderX + 12} ${shoulderY + 20}
          Q ${rightShoulderX + 14} ${shoulderY + 25} ${rightShoulderX + 8} ${shoulderY + 35}
          L ${rightShoulderX + 8 - w} ${shoulderY + 35}
          Q ${rightShoulderX + 14 - w} ${shoulderY + 25} ${rightShoulderX + 12 - w} ${shoulderY + 20}
          Q ${rightShoulderX + 8 - w} ${shoulderY + 12} ${rightShoulderX - w} ${shoulderY}
          Z
        `,
        leftElbow: { x: leftShoulderX - 12, y: shoulderY + 20 },
        rightElbow: { x: rightShoulderX + 12, y: shoulderY + 20 },
        leftWrist: { x: leftShoulderX - 8, y: shoulderY + 35 },
        rightWrist: { x: rightShoulderX + 8, y: shoulderY + 35 },
      };

    case ArmPose.CROSSED:
      return {
        left: `
          M ${leftShoulderX} ${shoulderY}
          Q ${leftShoulderX + 5} ${shoulderY + 15} ${leftShoulderX + 15} ${shoulderY + 25}
          Q ${leftShoulderX + 25} ${shoulderY + 30} ${50} ${shoulderY + 32}
          L ${50} ${shoulderY + 32 + w}
          Q ${leftShoulderX + 25} ${shoulderY + 30 + w} ${leftShoulderX + 15} ${shoulderY + 25 + w}
          Q ${leftShoulderX + 5} ${shoulderY + 15} ${leftShoulderX + w} ${shoulderY}
          Z
        `,
        right: `
          M ${rightShoulderX} ${shoulderY}
          Q ${rightShoulderX - 5} ${shoulderY + 15} ${rightShoulderX - 15} ${shoulderY + 25}
          Q ${rightShoulderX - 25} ${shoulderY + 30} ${50} ${shoulderY + 28}
          L ${50} ${shoulderY + 28 + w}
          Q ${rightShoulderX - 25} ${shoulderY + 30 + w} ${rightShoulderX - 15} ${shoulderY + 25 + w}
          Q ${rightShoulderX - 5} ${shoulderY + 15} ${rightShoulderX - w} ${shoulderY}
          Z
        `,
        leftElbow: { x: leftShoulderX + 15, y: shoulderY + 25 },
        rightElbow: { x: rightShoulderX - 15, y: shoulderY + 25 },
        leftWrist: { x: 50, y: shoulderY + 32 },
        rightWrist: { x: 50, y: shoulderY + 28 },
      };

    case ArmPose.WAVE:
      return {
        left: `
          M ${leftShoulderX} ${shoulderY}
          Q ${leftShoulderX - 10} ${shoulderY + 10} ${leftShoulderX - 15} ${shoulderY + 5}
          Q ${leftShoulderX - 20} ${shoulderY - 5} ${leftShoulderX - 18} ${shoulderY - 20}
          L ${leftShoulderX - 18 + w} ${shoulderY - 20}
          Q ${leftShoulderX - 20 + w} ${shoulderY - 5} ${leftShoulderX - 15 + w} ${shoulderY + 5}
          Q ${leftShoulderX - 10 + w} ${shoulderY + 10} ${leftShoulderX + w} ${shoulderY}
          Z
        `,
        right: `
          M ${rightShoulderX} ${shoulderY}
          Q ${rightShoulderX + 5} ${shoulderY + 15} ${rightShoulderX + 8} ${shoulderY + dims.upperArmLength}
          Q ${rightShoulderX + 10} ${shoulderY + dims.upperArmLength + 10} ${rightShoulderX + 5} ${shoulderY + dims.upperArmLength + dims.lowerArmLength}
          L ${rightShoulderX + 5 - w} ${shoulderY + dims.upperArmLength + dims.lowerArmLength}
          Q ${rightShoulderX + 10 - w} ${shoulderY + dims.upperArmLength + 10} ${rightShoulderX + 8 - w} ${shoulderY + dims.upperArmLength}
          Q ${rightShoulderX + 5 - w} ${shoulderY + 15} ${rightShoulderX - w} ${shoulderY}
          Z
        `,
        leftElbow: { x: leftShoulderX - 15, y: shoulderY + 5 },
        rightElbow: { x: rightShoulderX + 8, y: shoulderY + dims.upperArmLength },
        leftWrist: { x: leftShoulderX - 18, y: shoulderY - 20 },
        rightWrist: { x: rightShoulderX + 5, y: shoulderY + dims.upperArmLength + dims.lowerArmLength },
      };

    case ArmPose.PEACE:
    case ArmPose.THUMBS_UP:
      return {
        left: `
          M ${leftShoulderX} ${shoulderY}
          Q ${leftShoulderX - 5} ${shoulderY + 15} ${leftShoulderX - 8} ${shoulderY + dims.upperArmLength}
          Q ${leftShoulderX - 10} ${shoulderY + dims.upperArmLength + 10} ${leftShoulderX - 5} ${shoulderY + dims.upperArmLength + dims.lowerArmLength}
          L ${leftShoulderX - 5 + w} ${shoulderY + dims.upperArmLength + dims.lowerArmLength}
          Q ${leftShoulderX - 10 + w} ${shoulderY + dims.upperArmLength + 10} ${leftShoulderX - 8 + w} ${shoulderY + dims.upperArmLength}
          Q ${leftShoulderX - 5 + w} ${shoulderY + 15} ${leftShoulderX + w} ${shoulderY}
          Z
        `,
        right: `
          M ${rightShoulderX} ${shoulderY}
          Q ${rightShoulderX + 10} ${shoulderY + 8} ${rightShoulderX + 15} ${shoulderY + 3}
          Q ${rightShoulderX + 20} ${shoulderY - 8} ${rightShoulderX + 18} ${shoulderY - 25}
          L ${rightShoulderX + 18 - w} ${shoulderY - 25}
          Q ${rightShoulderX + 20 - w} ${shoulderY - 8} ${rightShoulderX + 15 - w} ${shoulderY + 3}
          Q ${rightShoulderX + 10 - w} ${shoulderY + 8} ${rightShoulderX - w} ${shoulderY}
          Z
        `,
        leftElbow: { x: leftShoulderX - 8, y: shoulderY + dims.upperArmLength },
        rightElbow: { x: rightShoulderX + 15, y: shoulderY + 3 },
        leftWrist: { x: leftShoulderX - 5, y: shoulderY + dims.upperArmLength + dims.lowerArmLength },
        rightWrist: { x: rightShoulderX + 18, y: shoulderY - 25 },
      };

    case ArmPose.POINTING:
      return {
        left: `
          M ${leftShoulderX} ${shoulderY}
          Q ${leftShoulderX - 5} ${shoulderY + 15} ${leftShoulderX - 8} ${shoulderY + dims.upperArmLength}
          Q ${leftShoulderX - 10} ${shoulderY + dims.upperArmLength + 10} ${leftShoulderX - 5} ${shoulderY + dims.upperArmLength + dims.lowerArmLength}
          L ${leftShoulderX - 5 + w} ${shoulderY + dims.upperArmLength + dims.lowerArmLength}
          Q ${leftShoulderX - 10 + w} ${shoulderY + dims.upperArmLength + 10} ${leftShoulderX - 8 + w} ${shoulderY + dims.upperArmLength}
          Q ${leftShoulderX - 5 + w} ${shoulderY + 15} ${leftShoulderX + w} ${shoulderY}
          Z
        `,
        right: `
          M ${rightShoulderX} ${shoulderY}
          Q ${rightShoulderX + 15} ${shoulderY + 5} ${rightShoulderX + 25} ${shoulderY}
          Q ${rightShoulderX + 35} ${shoulderY - 5} ${rightShoulderX + 45} ${shoulderY - 2}
          L ${rightShoulderX + 45} ${shoulderY - 2 + w}
          Q ${rightShoulderX + 35} ${shoulderY - 5 + w} ${rightShoulderX + 25} ${shoulderY + w}
          Q ${rightShoulderX + 15} ${shoulderY + 5} ${rightShoulderX - w} ${shoulderY}
          Z
        `,
        leftElbow: { x: leftShoulderX - 8, y: shoulderY + dims.upperArmLength },
        rightElbow: { x: rightShoulderX + 25, y: shoulderY },
        leftWrist: { x: leftShoulderX - 5, y: shoulderY + dims.upperArmLength + dims.lowerArmLength },
        rightWrist: { x: rightShoulderX + 45, y: shoulderY - 2 },
      };

    case ArmPose.ARMS_UP:
      // Both arms raised above head
      return {
        left: `
          M ${leftShoulderX} ${shoulderY}
          Q ${leftShoulderX - 10} ${shoulderY - 15} ${leftShoulderX - 5} ${shoulderY - dims.upperArmLength}
          Q ${leftShoulderX - 3} ${shoulderY - dims.upperArmLength - 10} ${leftShoulderX + 2} ${shoulderY - dims.upperArmLength - dims.lowerArmLength + 5}
          L ${leftShoulderX + 2 + w} ${shoulderY - dims.upperArmLength - dims.lowerArmLength + 5}
          Q ${leftShoulderX - 3 + w} ${shoulderY - dims.upperArmLength - 10} ${leftShoulderX - 5 + w} ${shoulderY - dims.upperArmLength}
          Q ${leftShoulderX - 10 + w} ${shoulderY - 15} ${leftShoulderX + w} ${shoulderY}
          Z
        `,
        right: `
          M ${rightShoulderX} ${shoulderY}
          Q ${rightShoulderX + 10} ${shoulderY - 15} ${rightShoulderX + 5} ${shoulderY - dims.upperArmLength}
          Q ${rightShoulderX + 3} ${shoulderY - dims.upperArmLength - 10} ${rightShoulderX - 2} ${shoulderY - dims.upperArmLength - dims.lowerArmLength + 5}
          L ${rightShoulderX - 2 - w} ${shoulderY - dims.upperArmLength - dims.lowerArmLength + 5}
          Q ${rightShoulderX + 3 - w} ${shoulderY - dims.upperArmLength - 10} ${rightShoulderX + 5 - w} ${shoulderY - dims.upperArmLength}
          Q ${rightShoulderX + 10 - w} ${shoulderY - 15} ${rightShoulderX - w} ${shoulderY}
          Z
        `,
        leftElbow: { x: leftShoulderX - 5, y: shoulderY - dims.upperArmLength },
        rightElbow: { x: rightShoulderX + 5, y: shoulderY - dims.upperArmLength },
        leftWrist: { x: leftShoulderX + 2, y: shoulderY - dims.upperArmLength - dims.lowerArmLength + 5 },
        rightWrist: { x: rightShoulderX - 2, y: shoulderY - dims.upperArmLength - dims.lowerArmLength + 5 },
      };

    case ArmPose.FLEXING:
      // Single arm flex (right arm bent showing bicep)
      return {
        left: `
          M ${leftShoulderX} ${shoulderY}
          Q ${leftShoulderX - 5} ${shoulderY + 15} ${leftShoulderX - 8} ${shoulderY + dims.upperArmLength}
          Q ${leftShoulderX - 10} ${shoulderY + dims.upperArmLength + 10} ${leftShoulderX - 5} ${shoulderY + dims.upperArmLength + dims.lowerArmLength}
          L ${leftShoulderX - 5 + w} ${shoulderY + dims.upperArmLength + dims.lowerArmLength}
          Q ${leftShoulderX - 10 + w} ${shoulderY + dims.upperArmLength + 10} ${leftShoulderX - 8 + w} ${shoulderY + dims.upperArmLength}
          Q ${leftShoulderX - 5 + w} ${shoulderY + 15} ${leftShoulderX + w} ${shoulderY}
          Z
        `,
        right: `
          M ${rightShoulderX} ${shoulderY}
          Q ${rightShoulderX + 15} ${shoulderY - 5} ${rightShoulderX + 20} ${shoulderY - 10}
          Q ${rightShoulderX + 18} ${shoulderY - 20} ${rightShoulderX + 10} ${shoulderY - 25}
          L ${rightShoulderX + 10 - w} ${shoulderY - 25}
          Q ${rightShoulderX + 18 - w} ${shoulderY - 20} ${rightShoulderX + 20 - w} ${shoulderY - 10}
          Q ${rightShoulderX + 15 - w} ${shoulderY - 5} ${rightShoulderX - w} ${shoulderY}
          Z
        `,
        leftElbow: { x: leftShoulderX - 8, y: shoulderY + dims.upperArmLength },
        rightElbow: { x: rightShoulderX + 20, y: shoulderY - 10 },
        leftWrist: { x: leftShoulderX - 5, y: shoulderY + dims.upperArmLength + dims.lowerArmLength },
        rightWrist: { x: rightShoulderX + 10, y: shoulderY - 25 },
      };

    case ArmPose.PRAYING:
      // Hands together in prayer position
      return {
        left: `
          M ${leftShoulderX} ${shoulderY}
          Q ${leftShoulderX + 5} ${shoulderY + 10} ${leftShoulderX + 10} ${shoulderY + dims.upperArmLength - 5}
          Q ${leftShoulderX + 12} ${shoulderY + dims.upperArmLength + 5} ${50 - w} ${shoulderY + dims.upperArmLength + 10}
          L ${50 - w} ${shoulderY + dims.upperArmLength + 10 + w}
          Q ${leftShoulderX + 12 + w} ${shoulderY + dims.upperArmLength + 5} ${leftShoulderX + 10 + w} ${shoulderY + dims.upperArmLength - 5}
          Q ${leftShoulderX + 5 + w} ${shoulderY + 10} ${leftShoulderX + w} ${shoulderY}
          Z
        `,
        right: `
          M ${rightShoulderX} ${shoulderY}
          Q ${rightShoulderX - 5} ${shoulderY + 10} ${rightShoulderX - 10} ${shoulderY + dims.upperArmLength - 5}
          Q ${rightShoulderX - 12} ${shoulderY + dims.upperArmLength + 5} ${50 + w} ${shoulderY + dims.upperArmLength + 10}
          L ${50 + w} ${shoulderY + dims.upperArmLength + 10 + w}
          Q ${rightShoulderX - 12 - w} ${shoulderY + dims.upperArmLength + 5} ${rightShoulderX - 10 - w} ${shoulderY + dims.upperArmLength - 5}
          Q ${rightShoulderX - 5 - w} ${shoulderY + 10} ${rightShoulderX - w} ${shoulderY}
          Z
        `,
        leftElbow: { x: leftShoulderX + 10, y: shoulderY + dims.upperArmLength - 5 },
        rightElbow: { x: rightShoulderX - 10, y: shoulderY + dims.upperArmLength - 5 },
        leftWrist: { x: 50 - 2, y: shoulderY + dims.upperArmLength + 10 },
        rightWrist: { x: 50 + 2, y: shoulderY + dims.upperArmLength + 10 },
      };

    case ArmPose.SHRUG:
      // Both shoulders raised with arms slightly out
      return {
        left: `
          M ${leftShoulderX} ${shoulderY - 5}
          Q ${leftShoulderX - 12} ${shoulderY} ${leftShoulderX - 18} ${shoulderY + dims.upperArmLength - 10}
          Q ${leftShoulderX - 20} ${shoulderY + dims.upperArmLength} ${leftShoulderX - 15} ${shoulderY + dims.upperArmLength + dims.lowerArmLength - 10}
          L ${leftShoulderX - 15 + w} ${shoulderY + dims.upperArmLength + dims.lowerArmLength - 10}
          Q ${leftShoulderX - 20 + w} ${shoulderY + dims.upperArmLength} ${leftShoulderX - 18 + w} ${shoulderY + dims.upperArmLength - 10}
          Q ${leftShoulderX - 12 + w} ${shoulderY} ${leftShoulderX + w} ${shoulderY - 5}
          Z
        `,
        right: `
          M ${rightShoulderX} ${shoulderY - 5}
          Q ${rightShoulderX + 12} ${shoulderY} ${rightShoulderX + 18} ${shoulderY + dims.upperArmLength - 10}
          Q ${rightShoulderX + 20} ${shoulderY + dims.upperArmLength} ${rightShoulderX + 15} ${shoulderY + dims.upperArmLength + dims.lowerArmLength - 10}
          L ${rightShoulderX + 15 - w} ${shoulderY + dims.upperArmLength + dims.lowerArmLength - 10}
          Q ${rightShoulderX + 20 - w} ${shoulderY + dims.upperArmLength} ${rightShoulderX + 18 - w} ${shoulderY + dims.upperArmLength - 10}
          Q ${rightShoulderX + 12 - w} ${shoulderY} ${rightShoulderX - w} ${shoulderY - 5}
          Z
        `,
        leftElbow: { x: leftShoulderX - 18, y: shoulderY + dims.upperArmLength - 10 },
        rightElbow: { x: rightShoulderX + 18, y: shoulderY + dims.upperArmLength - 10 },
        leftWrist: { x: leftShoulderX - 15, y: shoulderY + dims.upperArmLength + dims.lowerArmLength - 10 },
        rightWrist: { x: rightShoulderX + 15, y: shoulderY + dims.upperArmLength + dims.lowerArmLength - 10 },
      };

    case ArmPose.DOWN:
    default:
      return {
        left: `
          M ${leftShoulderX} ${shoulderY}
          Q ${leftShoulderX - 5} ${shoulderY + 15} ${leftShoulderX - 8} ${shoulderY + dims.upperArmLength}
          Q ${leftShoulderX - 10} ${shoulderY + dims.upperArmLength + 10} ${leftShoulderX - 5} ${shoulderY + dims.upperArmLength + dims.lowerArmLength}
          L ${leftShoulderX - 5 + w} ${shoulderY + dims.upperArmLength + dims.lowerArmLength}
          Q ${leftShoulderX - 10 + w} ${shoulderY + dims.upperArmLength + 10} ${leftShoulderX - 8 + w} ${shoulderY + dims.upperArmLength}
          Q ${leftShoulderX - 5 + w} ${shoulderY + 15} ${leftShoulderX + w} ${shoulderY}
          Z
        `,
        right: `
          M ${rightShoulderX} ${shoulderY}
          Q ${rightShoulderX + 5} ${shoulderY + 15} ${rightShoulderX + 8} ${shoulderY + dims.upperArmLength}
          Q ${rightShoulderX + 10} ${shoulderY + dims.upperArmLength + 10} ${rightShoulderX + 5} ${shoulderY + dims.upperArmLength + dims.lowerArmLength}
          L ${rightShoulderX + 5 - w} ${shoulderY + dims.upperArmLength + dims.lowerArmLength}
          Q ${rightShoulderX + 10 - w} ${shoulderY + dims.upperArmLength + 10} ${rightShoulderX + 8 - w} ${shoulderY + dims.upperArmLength}
          Q ${rightShoulderX + 5 - w} ${shoulderY + 15} ${rightShoulderX - w} ${shoulderY}
          Z
        `,
        leftElbow: { x: leftShoulderX - 8, y: shoulderY + dims.upperArmLength },
        rightElbow: { x: rightShoulderX + 8, y: shoulderY + dims.upperArmLength },
        leftWrist: { x: leftShoulderX - 5, y: shoulderY + dims.upperArmLength + dims.lowerArmLength },
        rightWrist: { x: rightShoulderX + 5, y: shoulderY + dims.upperArmLength + dims.lowerArmLength },
      };
  }
}

export function Arms({ pose, bodyType, skinTone, scale = 1 }: ArmsProps) {
  const dims = getArmDimensions(bodyType);
  const paths = getArmPaths(pose, dims);
  const shadowColor = adjustBrightness(skinTone, -30);
  const highlightColor = adjustBrightness(skinTone, 20);

  const ids = useGradientIds<ArmsGradientIds>(['leftArmGradient', 'rightArmGradient']);
  const leftGradientId = ids.leftArmGradient;
  const rightGradientId = ids.rightArmGradient;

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

      {/* Left arm */}
      <Path d={paths.left} fill={`url(#${leftGradientId})`} />
      {/* Left elbow shadow */}
      <Ellipse
        cx={paths.leftElbow.x}
        cy={paths.leftElbow.y}
        rx={dims.armWidth / 2}
        ry={dims.armWidth / 3}
        fill={shadowColor}
        opacity={0.2}
      />

      {/* Right arm */}
      <Path d={paths.right} fill={`url(#${rightGradientId})`} />
      {/* Right elbow shadow */}
      <Ellipse
        cx={paths.rightElbow.x}
        cy={paths.rightElbow.y}
        rx={dims.armWidth / 2}
        ry={dims.armWidth / 3}
        fill={shadowColor}
        opacity={0.2}
      />

      {/* Shoulder caps */}
      <Ellipse
        cx={32}
        cy={80}
        rx={dims.armWidth + 2}
        ry={dims.armWidth / 2 + 1}
        fill={skinTone}
      />
      <Ellipse
        cx={32}
        cy={80}
        rx={dims.armWidth}
        ry={dims.armWidth / 3}
        fill={highlightColor}
        opacity={0.3}
      />
      <Ellipse
        cx={68}
        cy={80}
        rx={dims.armWidth + 2}
        ry={dims.armWidth / 2 + 1}
        fill={skinTone}
      />
      <Ellipse
        cx={68}
        cy={80}
        rx={dims.armWidth}
        ry={dims.armWidth / 3}
        fill={highlightColor}
        opacity={0.3}
      />
    </G>
  );
}

// Export wrist positions for hand attachment
export function getWristPositions(pose: ArmPose, bodyType: BodyType) {
  const dims = getArmDimensions(bodyType);
  const paths = getArmPaths(pose, dims);
  return {
    left: paths.leftWrist,
    right: paths.rightWrist,
  };
}

export default Arms;
