/**
 * Hands Component - Hand rendering with 7 gesture variations
 * Renders left and right hands based on gesture type
 */

import React from 'react';
import { G, Path, Ellipse, Defs, RadialGradient, Stop } from 'react-native-svg';
import { HandGesture, SvgPartProps } from '../types';
import { adjustBrightness, useGradientIds } from '../utils';

type HandsGradientIds = {
  leftHandGradient: string;
  rightHandGradient: string;
};

interface HandsProps extends SvgPartProps {
  leftGesture: HandGesture;
  rightGesture: HandGesture;
  skinTone: string;
  leftPosition: { x: number; y: number };
  rightPosition: { x: number; y: number };
}

interface HandPaths {
  palm: string;
  fingers: string[];
  thumb: string;
}

function getHandPaths(gesture: HandGesture, isLeft: boolean): HandPaths {
  // Base hand at origin, will be translated to position
  const flip = isLeft ? 1 : -1;

  switch (gesture) {
    case HandGesture.FIST:
      return {
        palm: `
          M ${-4 * flip} -3
          Q ${-5 * flip} 0 ${-4 * flip} 4
          Q ${-2 * flip} 7 ${3 * flip} 7
          Q ${6 * flip} 6 ${6 * flip} 2
          Q ${6 * flip} -2 ${3 * flip} -4
          Q ${-1 * flip} -5 ${-4 * flip} -3
          Z
        `,
        fingers: [],
        thumb: `
          M ${-4 * flip} 0
          Q ${-7 * flip} -2 ${-6 * flip} -5
          Q ${-5 * flip} -7 ${-3 * flip} -6
          Q ${-2 * flip} -4 ${-3 * flip} -2
        `,
      };

    case HandGesture.PEACE:
      return {
        palm: `
          M ${-3 * flip} 0
          Q ${-4 * flip} 3 ${-2 * flip} 6
          Q ${1 * flip} 8 ${4 * flip} 6
          Q ${6 * flip} 4 ${5 * flip} 0
          Q ${4 * flip} -2 ${0 * flip} -2
          Q ${-2 * flip} -2 ${-3 * flip} 0
          Z
        `,
        fingers: [
          // Index finger up
          `M ${-1 * flip} -2 L ${-2 * flip} -12 Q ${-1 * flip} -14 ${0 * flip} -12 L ${1 * flip} -2`,
          // Middle finger up
          `M ${2 * flip} -2 L ${2 * flip} -14 Q ${3 * flip} -15 ${4 * flip} -14 L ${4 * flip} -2`,
        ],
        thumb: `
          M ${-3 * flip} 2
          Q ${-6 * flip} 1 ${-7 * flip} 3
          Q ${-7 * flip} 5 ${-5 * flip} 5
          Q ${-4 * flip} 5 ${-3 * flip} 4
        `,
      };

    case HandGesture.POINT:
      return {
        palm: `
          M ${-3 * flip} 0
          Q ${-4 * flip} 3 ${-2 * flip} 6
          Q ${1 * flip} 8 ${4 * flip} 6
          Q ${6 * flip} 4 ${5 * flip} 0
          Q ${4 * flip} -2 ${0 * flip} -2
          Q ${-2 * flip} -2 ${-3 * flip} 0
          Z
        `,
        fingers: [
          // Index finger pointing
          `M ${0 * flip} -2 L ${0 * flip} -15 Q ${1 * flip} -16 ${2 * flip} -15 L ${2 * flip} -2`,
        ],
        thumb: `
          M ${-3 * flip} 2
          Q ${-6 * flip} 1 ${-7 * flip} 3
          Q ${-7 * flip} 5 ${-5 * flip} 5
          Q ${-4 * flip} 5 ${-3 * flip} 4
        `,
      };

    case HandGesture.THUMBS_UP:
      return {
        palm: `
          M ${-3 * flip} -2
          Q ${-4 * flip} 1 ${-3 * flip} 5
          Q ${-1 * flip} 8 ${3 * flip} 7
          Q ${6 * flip} 6 ${6 * flip} 2
          Q ${5 * flip} -1 ${2 * flip} -2
          Q ${-1 * flip} -3 ${-3 * flip} -2
          Z
        `,
        fingers: [],
        thumb: `
          M ${-2 * flip} -2
          Q ${-3 * flip} -5 ${-2 * flip} -10
          Q ${-1 * flip} -12 ${1 * flip} -10
          Q ${2 * flip} -8 ${1 * flip} -4
          Q ${0 * flip} -2 ${-1 * flip} -2
        `,
      };

    case HandGesture.WAVE:
      return {
        palm: `
          M ${-4 * flip} 0
          Q ${-5 * flip} 3 ${-3 * flip} 6
          Q ${0 * flip} 8 ${4 * flip} 7
          Q ${7 * flip} 5 ${6 * flip} 1
          Q ${5 * flip} -2 ${1 * flip} -3
          Q ${-2 * flip} -3 ${-4 * flip} 0
          Z
        `,
        fingers: [
          // Index
          `M ${-2 * flip} -3 L ${-4 * flip} -11 Q ${-3 * flip} -13 ${-1 * flip} -11 L ${0 * flip} -3`,
          // Middle
          `M ${1 * flip} -3 L ${0 * flip} -14 Q ${1 * flip} -15 ${3 * flip} -14 L ${3 * flip} -3`,
          // Ring
          `M ${3 * flip} -2 L ${4 * flip} -12 Q ${5 * flip} -13 ${6 * flip} -11 L ${5 * flip} -2`,
          // Pinky
          `M ${5 * flip} 0 L ${7 * flip} -8 Q ${8 * flip} -9 ${9 * flip} -7 L ${7 * flip} 1`,
        ],
        thumb: `
          M ${-4 * flip} 2
          Q ${-7 * flip} 1 ${-8 * flip} 3
          Q ${-8 * flip} 5 ${-6 * flip} 6
          Q ${-5 * flip} 6 ${-4 * flip} 5
        `,
      };

    case HandGesture.HOLDING:
      return {
        palm: `
          M ${-3 * flip} -1
          Q ${-4 * flip} 2 ${-3 * flip} 5
          Q ${-1 * flip} 7 ${3 * flip} 6
          Q ${5 * flip} 5 ${5 * flip} 1
          Q ${4 * flip} -2 ${1 * flip} -3
          Q ${-1 * flip} -3 ${-3 * flip} -1
          Z
        `,
        fingers: [
          // Curved fingers for holding
          `M ${-1 * flip} -3 Q ${-3 * flip} -6 ${-1 * flip} -8 Q ${1 * flip} -9 ${2 * flip} -7 Q ${1 * flip} -5 ${0 * flip} -3`,
          `M ${2 * flip} -3 Q ${1 * flip} -7 ${3 * flip} -9 Q ${5 * flip} -9 ${5 * flip} -6 Q ${4 * flip} -4 ${3 * flip} -3`,
        ],
        thumb: `
          M ${-3 * flip} 1
          Q ${-5 * flip} -1 ${-6 * flip} 1
          Q ${-6 * flip} 3 ${-4 * flip} 4
          Q ${-3 * flip} 4 ${-3 * flip} 3
        `,
      };

    case HandGesture.OPEN:
    default:
      return {
        palm: `
          M ${-4 * flip} 0
          Q ${-5 * flip} 3 ${-3 * flip} 6
          Q ${0 * flip} 8 ${4 * flip} 7
          Q ${7 * flip} 5 ${6 * flip} 1
          Q ${5 * flip} -2 ${1 * flip} -3
          Q ${-2 * flip} -3 ${-4 * flip} 0
          Z
        `,
        fingers: [
          // Index
          `M ${-2 * flip} -3 L ${-3 * flip} -13 Q ${-2 * flip} -14 ${0 * flip} -13 L ${0 * flip} -3`,
          // Middle
          `M ${1 * flip} -3 L ${1 * flip} -15 Q ${2 * flip} -16 ${4 * flip} -15 L ${3 * flip} -3`,
          // Ring
          `M ${3 * flip} -2 L ${5 * flip} -13 Q ${6 * flip} -14 ${7 * flip} -12 L ${5 * flip} -2`,
          // Pinky
          `M ${5 * flip} 0 L ${8 * flip} -9 Q ${9 * flip} -10 ${10 * flip} -8 L ${7 * flip} 1`,
        ],
        thumb: `
          M ${-4 * flip} 2
          Q ${-8 * flip} 0 ${-9 * flip} 3
          Q ${-9 * flip} 6 ${-6 * flip} 7
          Q ${-4 * flip} 7 ${-4 * flip} 5
        `,
      };
  }
}

interface SingleHandProps {
  gesture: HandGesture;
  skinTone: string;
  position: { x: number; y: number };
  isLeft: boolean;
  gradientId: string;
}

function SingleHand({ gesture, skinTone, position, isLeft, gradientId }: SingleHandProps) {
  const paths = getHandPaths(gesture, isLeft);
  const shadowColor = adjustBrightness(skinTone, -25);

  return (
    <G transform={`translate(${position.x}, ${position.y})`}>
      {/* Palm */}
      <Path d={paths.palm} fill={`url(#${gradientId})`} />
      <Path d={paths.palm} fill={shadowColor} opacity={0.1} />

      {/* Fingers */}
      {paths.fingers.map((fingerPath, index) => (
        <G key={index}>
          <Path d={fingerPath} fill={`url(#${gradientId})`} />
          <Path d={fingerPath} fill={shadowColor} opacity={0.08} />
        </G>
      ))}

      {/* Thumb */}
      <Path d={paths.thumb} fill={`url(#${gradientId})`} />
      <Path d={paths.thumb} fill={shadowColor} opacity={0.12} />

      {/* Palm creases for open/wave hands */}
      {(gesture === HandGesture.OPEN || gesture === HandGesture.WAVE) && (
        <G>
          <Path
            d={`M ${(-2 * (isLeft ? 1 : -1))} 1 Q ${(0 * (isLeft ? 1 : -1))} 2 ${(3 * (isLeft ? 1 : -1))} 1`}
            stroke={shadowColor}
            strokeWidth={0.3}
            fill="none"
            opacity={0.3}
          />
          <Path
            d={`M ${(-2 * (isLeft ? 1 : -1))} 3 Q ${(1 * (isLeft ? 1 : -1))} 4 ${(4 * (isLeft ? 1 : -1))} 3`}
            stroke={shadowColor}
            strokeWidth={0.3}
            fill="none"
            opacity={0.25}
          />
        </G>
      )}

      {/* Knuckle highlights */}
      {(gesture === HandGesture.FIST || gesture === HandGesture.HOLDING) && (
        <G>
          <Ellipse cx={0} cy={-1} rx={3} ry={1.5} fill={adjustBrightness(skinTone, 15)} opacity={0.3} />
        </G>
      )}
    </G>
  );
}

export function Hands({
  leftGesture,
  rightGesture,
  skinTone,
  leftPosition,
  rightPosition,
  scale = 1,
}: HandsProps) {
  const highlightColor = adjustBrightness(skinTone, 15);
  const shadowColor = adjustBrightness(skinTone, -20);

  // Use stable gradient IDs for consistent rendering
  const ids = useGradientIds<HandsGradientIds>(['leftHandGradient', 'rightHandGradient']);
  const leftGradientId = ids.leftHandGradient;
  const rightGradientId = ids.rightHandGradient;

  return (
    <G transform={`scale(${scale})`}>
      <Defs>
        <RadialGradient id={leftGradientId} cx="40%" cy="40%" rx="60%" ry="60%">
          <Stop offset="0%" stopColor={highlightColor} />
          <Stop offset="50%" stopColor={skinTone} />
          <Stop offset="100%" stopColor={shadowColor} />
        </RadialGradient>
        <RadialGradient id={rightGradientId} cx="60%" cy="40%" rx="60%" ry="60%">
          <Stop offset="0%" stopColor={highlightColor} />
          <Stop offset="50%" stopColor={skinTone} />
          <Stop offset="100%" stopColor={shadowColor} />
        </RadialGradient>
      </Defs>

      {/* Left hand */}
      <SingleHand
        gesture={leftGesture}
        skinTone={skinTone}
        position={leftPosition}
        isLeft={true}
        gradientId={leftGradientId}
      />

      {/* Right hand */}
      <SingleHand
        gesture={rightGesture}
        skinTone={skinTone}
        position={rightPosition}
        isLeft={false}
        gradientId={rightGradientId}
      />
    </G>
  );
}

export default Hands;
