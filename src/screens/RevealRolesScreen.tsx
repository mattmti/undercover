import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { Player } from "../types/game";
import { getRoleLabel, getRoleEmoji } from "../utils/gameLogic";

interface RevealRolesScreenProps {
  players: Player[];
  onAllRevealed: () => void;
}

export default function RevealRolesScreen({ players, onAllRevealed }: RevealRolesScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showCard, setShowCard] = useState(false);
  const flipAnim = useRef(new Animated.Value(0)).current;

  const currentPlayer = players[currentIndex];
  const isLast = currentIndex === players.length - 1;

  const flipCard = () => {
    Animated.timing(flipAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start(() => setShowCard(true));
  };

  const next = () => {
    setShowCard(false);
    flipAnim.setValue(0);
    if (isLast) {
      onAllRevealed();
    } else {
      setCurrentIndex((i) => i + 1);
    }
  };

  const frontRotate = flipAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ["0deg", "90deg", "90deg"],
  });

  const backRotate = flipAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ["90deg", "90deg", "0deg"],
  });

  const roleColor = "#9B59B6";

  return (
    <View style={styles.container}>
      <View style={styles.progressBar}>
        {players.map((_, i) => (
          <View
            key={i}
            style={[
              styles.progressDot,
              i < currentIndex && styles.progressDotDone,
              i === currentIndex && styles.progressDotActive,
            ]}
          />
        ))}
      </View>

      <Text style={styles.instruction}>Passe le téléphone à</Text>
      <Text style={styles.playerName}>{currentPlayer.name}</Text>
      <Text style={styles.sub}>
        {currentIndex + 1} / {players.length}
      </Text>

      <View style={styles.cardContainer}>
        {/* Front: tap to reveal */}
        <Animated.View
          style={[
            styles.card,
            styles.cardFront,
            { transform: [{ rotateY: frontRotate }] },
            showCard && { display: "none" },
          ]}
        >
          <TouchableOpacity
            style={styles.cardInner}
            onPress={flipCard}
            activeOpacity={0.9}
          >
            <Text style={styles.cardFrontEmoji}>👆</Text>
            <Text style={styles.cardFrontText}>Appuie pour voir{"\n"}ton rôle</Text>
            <Text style={styles.cardFrontHint}>Assure-toi que personne ne regarde</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Back: role revealed */}
        <Animated.View
          style={[
            styles.card,
            styles.cardBack,
            { transform: [{ rotateY: backRotate }] },
            !showCard && { display: "none" },
            { borderColor: roleColor },
          ]}
        >
          <View style={styles.cardInner}>
            {currentPlayer.word ? (
              <View style={styles.wordBox}>
                <Text style={styles.wordLabel}>TON MOT</Text>
                <Text style={styles.word}>{currentPlayer.word}</Text>
              </View>
            ) : (
              <View style={styles.wordBox}>
                <Text style={styles.wordLabel}>TON MOT</Text>
                <Text style={styles.noWord}>Aucun 👁️</Text>
                <Text style={styles.noWordHint}>
                  Essaie de deviner le mot des civils{"\n"}sans te trahir !
                </Text>
              </View>
            )}

            <TouchableOpacity style={[styles.nextBtn, { backgroundColor: roleColor }]} onPress={next}>
              <Text style={styles.nextBtnText}>
                {isLast ? "Commencer la partie !" : "J'ai mémorisé →"}
              </Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D0D",
    alignItems: "center",
    paddingTop: 60,
    paddingHorizontal: 24,
  },
  progressBar: {
    flexDirection: "row",
    gap: 6,
    marginBottom: 48,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#2A2A2A",
  },
  progressDotDone: { backgroundColor: "#4A4A4A" },
  progressDotActive: { backgroundColor: "#9B59B6", width: 24 },
  instruction: {
    color: "#666",
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 8,
  },
  playerName: {
    fontSize: 40,
    fontWeight: "900",
    color: "#FFF",
    letterSpacing: -1,
    marginBottom: 6,
    textAlign: "center",
  },
  sub: {
    color: "#444",
    fontSize: 14,
    marginBottom: 48,
  },
  cardContainer: {
    width: "100%",
    aspectRatio: 0.7,
    maxHeight: 420,
  },
  card: {
    position: "absolute",
    width: "100%",
    height: "100%",
    borderRadius: 24,
    backfaceVisibility: "hidden",
  },
  cardFront: {
    backgroundColor: "#1A1A1A",
    borderWidth: 2,
    borderColor: "#2A2A2A",
  },
  cardBack: {
    backgroundColor: "#1A1A1A",
    borderWidth: 2,
  },
  cardInner: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 28,
    gap: 16,
  },
  cardFrontEmoji: { fontSize: 48, marginBottom: 8 },
  cardFrontText: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 30,
  },
  cardFrontHint: {
    color: "#444",
    fontSize: 13,
    textAlign: "center",
    marginTop: 8,
  },
  roleEmoji: { fontSize: 48 },
  roleLabel: {
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  wordBox: {
    backgroundColor: "#111",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    width: "100%",
    marginVertical: 8,
  },
  wordLabel: {
    color: "#555",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 8,
  },
  word: { color: "#FFF", fontSize: 32, fontWeight: "900" },
  noWord: { color: "#FFF", fontSize: 28, fontWeight: "900" },
  noWordHint: {
    color: "#555",
    fontSize: 13,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 18,
  },
  nextBtn: {
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 50,
    marginTop: 8,
  },
  nextBtnText: { color: "#FFF", fontSize: 15, fontWeight: "700" },
});