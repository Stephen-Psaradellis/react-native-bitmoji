/**
 * ProportionSlider Component
 *
 * A slider control for adjusting facial proportions.
 * Supports values from -1 to 1 with 0 as the default (neutral).
 */

import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  useColorScheme,
} from 'react-native';
import Slider from '@react-native-community/slider';
import { colors, darkTheme } from '../../constants/theme';

// =============================================================================
// TYPES
// =============================================================================

export interface ProportionSliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  minLabel?: string;
  maxLabel?: string;
  step?: number;
}

// =============================================================================
// COMPONENT
// =============================================================================

export function ProportionSlider({
  label,
  value,
  onChange,
  minLabel = 'Less',
  maxLabel = 'More',
  step = 0.1,
}: ProportionSliderProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const handleValueChange = useCallback(
    (newValue: number) => {
      // Round to nearest step to avoid floating point issues
      const rounded = Math.round(newValue / step) * step;
      onChange(rounded);
    },
    [onChange, step]
  );

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Text style={[styles.label, isDark && styles.labelDark]}>{label}</Text>
        <Text style={[styles.value, isDark && styles.valueDark]}>
          {value > 0 ? `+${value.toFixed(1)}` : value.toFixed(1)}
        </Text>
      </View>
      <Slider
        style={styles.slider}
        minimumValue={-1}
        maximumValue={1}
        value={value}
        onValueChange={handleValueChange}
        step={step}
        minimumTrackTintColor={isDark ? colors.primary[400] : colors.primary[500]}
        maximumTrackTintColor={isDark ? darkTheme.glassBorder : colors.neutral[300]}
        thumbTintColor={isDark ? colors.primary[400] : colors.primary[500]}
      />
      <View style={styles.rangeLabels}>
        <Text style={[styles.rangeLabel, isDark && styles.rangeLabelDark]}>
          {minLabel}
        </Text>
        <Text style={[styles.rangeLabel, isDark && styles.rangeLabelDark]}>
          {maxLabel}
        </Text>
      </View>
    </View>
  );
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.neutral[700],
  },
  labelDark: {
    color: darkTheme.textPrimary,
  },
  value: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary[600],
    minWidth: 40,
    textAlign: 'right',
  },
  valueDark: {
    color: colors.primary[400],
  },
  slider: {
    width: '100%',
    height: 40,
  },
  rangeLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -4,
  },
  rangeLabel: {
    fontSize: 10,
    color: colors.neutral[400],
  },
  rangeLabelDark: {
    color: darkTheme.textMuted,
  },
});

export default ProportionSlider;
