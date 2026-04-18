import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from "react-native";
import { Player } from "../types/game";
import { getActivePlayers, getRoleEmoji } from "../utils/gameLogic";

interface PlayingScreenProps {
  players: Player[];
  firstPlayer: Player;
  onVote: () => void;
}

export default function PlayingScreen({ players, firstPlayer, onVote }: PlayingScreenProps) {
  const active = getActivePlayers(players);
  const eliminated = players.filter((p) => p.isEliminated);

  return (
    <View style={styles.container}>
      <View style={styles.topBadge}>
        <Text style={styles.topBadgeText}>PARTIE EN COURS</Text>
      </View>

      <View style={styles.firstPlayerCard}>
        <Text style={styles.firstPlayerLabel}>🎲 Commence en premier</Text>
        <Text style={styles.firstPlayerName}>{firstPlayer.name}</Text>
        <Text style={styles.firstPlayerHint}>Donne un indice sur ton mot sans le dire !</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Joueurs actifs · {active.length}
        </Text>
        <View style={styles.playerGrid}>
          {active.map((p) => (
            <View key={p.id} style={styles.chip}>
              <Text style={styles.chipText}>{p.name}</Text>
            </View>
          ))}
        </View>
      </View>

      {eliminated.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Éliminés · {eliminated.length}</Text>
          <View style={styles.playerGrid}>
            {eliminated.map((p) => (
              <View key={p.id} style={[styles.chip, styles.chipEliminated]}>
                <Text style={styles.chipEliminatedEmoji}>{getRoleEmoji(p.role)}</Text>
                <Text style={styles.chipEliminatedText}>{p.name}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      <View style={styles.rules}>
        <Text style={styles.rulesTitle}>Déroulement</Text>
        <Text style={styles.rulesText}>
          Chacun donne un indice sur son mot, puis le groupe vote pour éliminer un suspect.
        </Text>
      </View>

      <TouchableOpacity style={styles.voteBtn} onPress={onVote} activeOpacity={0.85}>
        <Text style={styles.voteBtnText}>🗳️  VOTER</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D0D",
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  topBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#1A1A1A",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 50,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: "#2A2A2A",
  },
  topBadgeText: {
    color: "#4CAF50",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
  },
  firstPlayerCard: {
    backgroundColor: "#9B59B6",
    borderRadius: 20,
    padding: 24,
    marginBottom: 28,
    shadowColor: "#9B59B6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
  },
  firstPlayerLabel: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 6,
  },
  firstPlayerName: {
    color: "#FFF",
    fontSize: 36,
    fontWeight: "900",
    letterSpacing: -1,
    marginBottom: 8,
  },
  firstPlayerHint: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 13,
    lineHeight: 18,
  },
  section: { marginBottom: 24 },
  sectionTitle: {
    color: "#555",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 12,
    textTransform: "uppercase",
  },
  playerGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    backgroundColor: "#1A1A1A",
    borderRadius: 50,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#2A2A2A",
  },
  chipText: { color: "#CCC", fontSize: 14, fontWeight: "600" },
  chipEliminated: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderColor: "#333",
    opacity: 0.5,
  },
  chipEliminatedEmoji: { fontSize: 14 },
  chipEliminatedText: {
    color: "#666",
    fontSize: 14,
    fontWeight: "600",
    textDecorationLine: "line-through",
  },
  rules: {
    flex: 1,
    justifyContent: "flex-end",
    marginBottom: 16,
  },
  rulesTitle: { color: "#444", fontSize: 12, fontWeight: "700", letterSpacing: 1, marginBottom: 6 },
  rulesText: { color: "#333", fontSize: 14, lineHeight: 20 },
  voteBtn: {
    backgroundColor: "#E74C3C",
    paddingVertical: 20,
    borderRadius: 50,
    alignItems: "center",
    marginBottom: 32,
    shadowColor: "#E74C3C",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
  },
  voteBtnText: { color: "#FFF", fontSize: 18, fontWeight: "800", letterSpacing: 2 },
});
