import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from "react-native";

const { width } = Dimensions.get("window");

interface HomeScreenProps {
  onStart: () => void;
}

export default function HomeScreen({ onStart }: HomeScreenProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 900,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.04,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.bgCircle1} />
      <View style={styles.bgCircle2} />
      <Animated.View
        style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <Text style={styles.eyebrow}>🕵️ JEU DE RÔLES</Text>
        <Text style={styles.title}>UNDER{"\n"}COVER</Text>
        <Text style={styles.subtitle}>
          Civils, Imposteurs & Mr White.{"\n"}Qui ment parmi vous ?
        </Text>

        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <TouchableOpacity style={styles.button} onPress={onStart} activeOpacity={0.85}>
            <Text style={styles.buttonText}>LANCER UNE PARTIE</Text>
          </TouchableOpacity>
        </Animated.View>

        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <Text style={styles.legendEmoji}>👤</Text>
            <Text style={styles.legendText}>Civil</Text>
          </View>
          <View style={styles.legendItem}>
            <Text style={styles.legendEmoji}>🕵️</Text>
            <Text style={styles.legendText}>Imposteur</Text>
          </View>
          <View style={styles.legendItem}>
            <Text style={styles.legendEmoji}>👁️</Text>
            <Text style={styles.legendText}>Mr White</Text>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D0D",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  bgCircle1: {
    position: "absolute",
    width: 400,
    height: 400,
    borderRadius: 200,
    backgroundColor: "#1a0533",
    top: -100,
    right: -100,
  },
  bgCircle2: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: "#0d1a33",
    bottom: -50,
    left: -80,
  },
  content: {
    alignItems: "center",
    paddingHorizontal: 32,
  },
  eyebrow: {
    color: "#9B59B6",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 4,
    marginBottom: 16,
    textTransform: "uppercase",
  },
  title: {
    fontSize: 72,
    fontWeight: "900",
    color: "#FFFFFF",
    textAlign: "center",
    lineHeight: 72,
    letterSpacing: -2,
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 16,
    color: "#888",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 52,
  },
  button: {
    backgroundColor: "#9B59B6",
    paddingHorizontal: 40,
    paddingVertical: 18,
    borderRadius: 50,
    shadowColor: "#9B59B6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  buttonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 2,
  },
  legend: {
    flexDirection: "row",
    marginTop: 56,
    gap: 32,
  },
  legendItem: {
    alignItems: "center",
    gap: 6,
  },
  legendEmoji: {
    fontSize: 24,
  },
  legendText: {
    color: "#555",
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 1,
  },
});
