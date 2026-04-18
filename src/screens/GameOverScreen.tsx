import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  FlatList,
} from "react-native";
import { Player } from "../types/game";
import { getRoleLabel, getRoleEmoji } from "../utils/gameLogic";

interface GameOverScreenProps {
  winner: "civils" | "imposteurs" | "mrwhite";
  players: Player[];
  civilWord: string;
  imposteurWord: string;
  onPlayAgain: () => void;
  onPlayAgainSamePlayers: () => void;
  onHome: () => void;
}

const WINNER_CONFIG = {
  civils: {
    emoji: "🎉",
    title: "Les Civils gagnent !",
    subtitle: "Les imposteurs ont été démasqués.",
    color: "#4CAF50",
    bg: "#0A1F0A",
  },
  imposteurs: {
    emoji: "🕵️",
    title: "Les Imposteurs gagnent !",
    subtitle: "Ils ont trompé tout le monde.",
    color: "#E74C3C",
    bg: "#1F0A0A",
  },
  mrwhite: {
    emoji: "👁️",
    title: "Mr White gagne !",
    subtitle: "Il a deviné le mot secret.",
    color: "#F39C12",
    bg: "#1F1400",
  },
};

export default function GameOverScreen({
  winner,
  players,
  civilWord,
  imposteurWord,
  onPlayAgain,
  onPlayAgainSamePlayers,
  onHome,
}: GameOverScreenProps) {
  const config = WINNER_CONFIG[winner];
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: config.bg }]}>
      <Animated.View
        style={[styles.top, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}
      >
        <Text style={styles.emoji}>{config.emoji}</Text>
        <Text style={[styles.title, { color: config.color }]}>{config.title}</Text>
        <Text style={styles.subtitle}>{config.subtitle}</Text>
      </Animated.View>

      <View style={styles.wordsRow}>
        <View style={styles.wordCard}>
          <Text style={styles.wordCardLabel}>Mot civil</Text>
          <Text style={styles.wordCardValue}>{civilWord}</Text>
        </View>
        <View style={[styles.wordCard, styles.wordCardImposteur]}>
          <Text style={styles.wordCardLabel}>Mot imposteur</Text>
          <Text style={styles.wordCardValue}>{imposteurWord}</Text>
        </View>
      </View>

      <Text style={styles.rolesTitle}>Récapitulatif</Text>
      <FlatList
        data={players}
        keyExtractor={(p) => p.id}
        style={styles.list}
        renderItem={({ item }) => {
          const roleColor =
            item.role === "civil"
              ? "#4CAF50"
              : item.role === "imposteur"
              ? "#E74C3C"
              : "#F39C12";
          return (
            <View style={[styles.playerRow, item.isEliminated && styles.playerRowEliminated]}>
              <Text style={styles.playerEmoji}>{getRoleEmoji(item.role)}</Text>
              <Text style={styles.playerName}>{item.name}</Text>
              <View style={[styles.rolePill, { backgroundColor: roleColor + "22", borderColor: roleColor }]}>
                <Text style={[styles.rolePillText, { color: roleColor }]}>
                  {getRoleLabel(item.role)}
                </Text>
              </View>
              {item.isEliminated && <Text style={styles.xMark}>✕</Text>}
            </View>
          );
        }}
      />

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.playAgainBtn, { backgroundColor: config.color }]}
          onPress={onPlayAgainSamePlayers}
        >
          <Text style={styles.playAgainText}>🔄  REJOUER (mêmes joueurs)</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.newGameBtn}
          onPress={onPlayAgain}
        >
          <Text style={styles.newGameBtnText}>Nouvelle partie</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.homeBtn} onPress={onHome}>
          <Text style={styles.homeBtnText}>Accueil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  top: { alignItems: "center", marginBottom: 32 },
  emoji: { fontSize: 64, marginBottom: 12 },
  title: { fontSize: 34, fontWeight: "900", textAlign: "center", letterSpacing: -1 },
  subtitle: { color: "#888", fontSize: 15, marginTop: 8, textAlign: "center" },
  wordsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 28,
  },
  wordCard: {
    flex: 1,
    backgroundColor: "#0D2E0D",
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#4CAF50",
  },
  wordCardImposteur: {
    backgroundColor: "#2E0D0D",
    borderColor: "#E74C3C",
  },
  wordCardLabel: { color: "#666", fontSize: 11, fontWeight: "700", letterSpacing: 1.5, marginBottom: 6 },
  wordCardValue: { color: "#FFF", fontSize: 20, fontWeight: "900" },
  rolesTitle: {
    color: "#444",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 12,
    textTransform: "uppercase",
  },
  list: { flex: 1 },
  playerRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    gap: 12,
  },
  playerRowEliminated: { opacity: 0.5 },
  playerEmoji: { fontSize: 18 },
  playerName: { flex: 1, color: "#FFF", fontSize: 16, fontWeight: "600" },
  rolePill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 50,
    borderWidth: 1,
  },
  rolePillText: { fontSize: 12, fontWeight: "700" },
  xMark: { color: "#555", fontSize: 14 },
  footer: { paddingVertical: 20, gap: 12 },
  playAgainBtn: {
    paddingVertical: 18,
    borderRadius: 50,
    alignItems: "center",
  },
  playAgainText: { color: "#FFF", fontSize: 16, fontWeight: "800", letterSpacing: 2 },
  newGameBtn: {
    paddingVertical: 14,
    borderRadius: 50,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#333",
  },
  newGameBtnText: { color: "#AAA", fontSize: 15, fontWeight: "600" },
  homeBtn: {
    paddingVertical: 14,
    alignItems: "center",
  },
  homeBtnText: { color: "#555", fontSize: 16, fontWeight: "600" },
});