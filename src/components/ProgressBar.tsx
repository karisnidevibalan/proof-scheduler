// src/components/ProgressBar.tsx
import React from "react";
import { View, StyleSheet } from "react-native";
import colors from "../theme/colors";

type Props = { progress: number }; // 0..1

export default function ProgressBar({ progress }: Props) {
  const pct = Math.max(0, Math.min(1, progress || 0));
  return (
    <View style={styles.track}>
      <View style={[styles.fill, { width: `${pct * 100}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 8,
    backgroundColor: "#E9EEF7",
    borderRadius: 8,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 8,
  },
});
