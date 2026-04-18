import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { Player } from "../types/game";
import { getActivePlayers, getRoleLabel, getRoleEmoji } from "../utils/gameLogic";

// ─── Vote Screen ──────────────────────────────────────────────────────────────

interface VoteScreenProps {
  players: Player[];
  onEliminate: (player: Player) => void;
  onCancel: () => void;
}

export function VoteScreen({ players, onEliminate, onCancel }: VoteScreenProps) {
  const [selected, setSelected] = useState<Player | null>(null);
  const active = getActivePlayers(players);

  const confirm = () => {
    if (!selected) return;
    Alert.alert(
      `Éliminer ${selected.name} ?`,
      "Cette action est irréversible.",
      [
        { text: "Annuler", style: "cancel" },
        { text: "Confirmer", style: "destructive", onPress: () => onEliminate(selected) },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onCancel} style={styles.backBtn}>
          <Text style={styles.backText}>← Retour</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>🗳️ Vote</Text>
      <Text style={styles.subtitle}>Choisissez le joueur à éliminer</Text>

      <FlatList
        data={active}
        keyExtractor={(p) => p.id}
        style={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.playerRow, selected?.id === item.id && styles.playerRowSelected]}
            onPress={() => setSelected(item)}
            activeOpacity={0.8}
          >
            <View style={[styles.radio, selected?.id === item.id && styles.radioSelected]} />
            <Text style={styles.playerName}>{item.name}</Text>
            {selected?.id === item.id && <Text style={styles.checkmark}>✓</Text>}
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        style={[styles.confirmBtn, !selected && styles.confirmBtnDisabled]}
        onPress={confirm}
        disabled={!selected}
      >
        <Text style={styles.confirmBtnText}>CONFIRMER L'ÉLIMINATION</Text>
      </TouchableOpacity>
    </View>
  );
}

// ─── Reveal Eliminated Screen ──────────────────────────────────────────────────
// MODIF 1 : on affiche uniquement le rôle, pas le mot

interface RevealEliminatedProps {
  player: Player;
  onContinue: () => void;
}

export function RevealEliminatedScreen({ player, onContinue }: RevealEliminatedProps) {
  const roleColor =
    player.role === "civil"
      ? "#4CAF50"
      : player.role === "imposteur"
      ? "#E74C3C"
      : "#F39C12";

  return (
    <View style={styles.container}>
      <View style={styles.revealCenter}>
        <Text style={styles.revealTitle}>Éliminé !</Text>
        <Text style={styles.revealName}>{player.name}</Text>

        <View style={[styles.roleBadge, { borderColor: roleColor }]}>
          <Text style={styles.roleBadgeEmoji}>{getRoleEmoji(player.role)}</Text>
          <Text style={[styles.roleBadgeText, { color: roleColor }]}>
            {getRoleLabel(player.role)}
          </Text>
        </View>

        {/* Mot retiré intentionnellement */}

        {player.role === "mrwhite" && (
          <View style={styles.mrwhiteAlert}>
            <Text style={styles.mrwhiteAlertText}>
              Mr White a été découvert ! Il peut tenter de deviner le mot des civils pour renverser la situation…
            </Text>
          </View>
        )}
      </View>

      <TouchableOpacity style={[styles.confirmBtn, { backgroundColor: roleColor }]} onPress={onContinue}>
        <Text style={styles.confirmBtnText}>
          {player.role === "mrwhite" ? "MR WHITE DEVINE →" : "CONTINUER →"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

// ─── Mr White Guess Screen ──────────────────────────────────────────────────────
// MODIF 3 : KeyboardAvoidingView pour que le clavier ne cache pas le champ

interface MrWhiteGuessProps {
  player: Player;
  civilWord: string;
  onGuess: (correct: boolean) => void;
}

export function MrWhiteGuessScreen({ player, civilWord, onGuess }: MrWhiteGuessProps) {
  const [guess, setGuess] = useState("");

  const handleSubmit = () => {
    if (!guess.trim()) return;
    const correct = guess.trim().toLowerCase() === civilWord.toLowerCase();
    onGuess(correct);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={20}
    >
      <ScrollView
        contentContainerStyle={styles.mrWhiteScroll}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.mrWhiteEmoji}>👁️</Text>
        <Text style={styles.revealTitle}>Mr White</Text>
        <Text style={styles.revealName}>{player.name}</Text>
        <Text style={styles.mrWhiteInstr}>
          Tu as été éliminé ! Devine le mot des civils pour gagner quand même.
        </Text>

        <TextInput
          style={styles.guessInput}
          placeholder="Ton mot..."
          placeholderTextColor="#444"
          value={guess}
          onChangeText={setGuess}
          returnKeyType="done"
          onSubmitEditing={handleSubmit}
        />

        <TouchableOpacity
          style={[styles.confirmBtn, !guess.trim() && styles.confirmBtnDisabled, { marginTop: 24 }]}
          onPress={handleSubmit}
          disabled={!guess.trim()}
        >
          <Text style={styles.confirmBtnText}>VALIDER MA RÉPONSE</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D0D",
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  header: { marginBottom: 32 },
  backBtn: { padding: 4 },
  backText: { color: "#9B59B6", fontSize: 16, fontWeight: "600" },
  title: { fontSize: 42, fontWeight: "900", color: "#FFF", marginBottom: 8 },
  subtitle: { color: "#666", fontSize: 15, marginBottom: 28 },
  list: { flex: 1 },
  playerRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    borderRadius: 14,
    padding: 18,
    marginBottom: 10,
    gap: 14,
    borderWidth: 2,
    borderColor: "transparent",
  },
  playerRowSelected: {
    borderColor: "#E74C3C",
    backgroundColor: "#1F1010",
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#444",
  },
  radioSelected: { borderColor: "#E74C3C", backgroundColor: "#E74C3C" },
  playerName: { flex: 1, color: "#FFF", fontSize: 18, fontWeight: "700" },
  checkmark: { color: "#E74C3C", fontSize: 18, fontWeight: "900" },
  confirmBtn: {
    backgroundColor: "#E74C3C",
    paddingVertical: 18,
    borderRadius: 50,
    alignItems: "center",
    marginBottom: 32,
  },
  confirmBtnDisabled: { backgroundColor: "#2A2A2A" },
  confirmBtnText: { color: "#FFF", fontSize: 15, fontWeight: "800", letterSpacing: 1.5 },

  // Reveal
  revealCenter: { flex: 1, alignItems: "center", justifyContent: "center", gap: 20 },
  revealTitle: { color: "#666", fontSize: 20, fontWeight: "700", letterSpacing: 2, textAlign: "center" },
  revealName: { color: "#FFF", fontSize: 44, fontWeight: "900", letterSpacing: -1, textAlign: "center" },
  roleBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 2,
    borderRadius: 50,
    paddingHorizontal: 24,
    paddingVertical: 10,
  },
  roleBadgeEmoji: { fontSize: 22 },
  roleBadgeText: { fontSize: 18, fontWeight: "800", letterSpacing: 2 },
  mrwhiteAlert: {
    backgroundColor: "#1A1200",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#F39C12",
    marginTop: 8,
  },
  mrwhiteAlertText: { color: "#F39C12", fontSize: 14, textAlign: "center", lineHeight: 20 },

  // Mr White guess
  mrWhiteScroll: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
    paddingBottom: 40,
  },
  mrWhiteEmoji: { fontSize: 56 },
  mrWhiteInstr: { color: "#888", fontSize: 15, textAlign: "center", lineHeight: 22 },
  guessInput: {
    backgroundColor: "#1A1A1A",
    borderRadius: 14,
    paddingHorizontal: 20,
    paddingVertical: 16,
    color: "#FFF",
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    width: "100%",
    borderWidth: 2,
    borderColor: "#F39C12",
  },
});