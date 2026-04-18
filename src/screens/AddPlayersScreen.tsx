import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";

interface AddPlayersScreenProps {
  onNext: (names: string[]) => void;
  onBack: () => void;
}

export default function AddPlayersScreen({ onNext, onBack }: AddPlayersScreenProps) {
  const [players, setPlayers] = useState<string[]>([]);
  const [currentName, setCurrentName] = useState("");
  const inputRef = useRef<TextInput>(null);

  const addPlayer = () => {
    const name = currentName.trim();
    if (!name) return;
    if (players.includes(name)) {
      Alert.alert("Nom déjà utilisé", "Chaque joueur doit avoir un nom unique.");
      return;
    }
    setPlayers([...players, name]);
    setCurrentName("");
    inputRef.current?.focus();
  };

  const removePlayer = (index: number) => {
    setPlayers(players.filter((_, i) => i !== index));
  };

  const handleNext = () => {
    if (players.length < 3) {
      Alert.alert("Pas assez de joueurs", "Il faut au moins 3 joueurs pour jouer.");
      return;
    }
    onNext(players);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backText}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.step}>Étape 1 / 2</Text>
      </View>

      <Text style={styles.title}>Joueurs</Text>
      <Text style={styles.subtitle}>Ajoutez les participants à la partie</Text>

      <View style={styles.inputRow}>
        <TextInput
          ref={inputRef}
          style={styles.input}
          placeholder="Nom du joueur..."
          placeholderTextColor="#444"
          value={currentName}
          onChangeText={setCurrentName}
          onSubmitEditing={addPlayer}
          returnKeyType="done"
          autoFocus
        />
        <TouchableOpacity style={styles.addBtn} onPress={addPlayer}>
          <Text style={styles.addBtnText}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={players}
        keyExtractor={(_, i) => i.toString()}
        style={styles.list}
        renderItem={({ item, index }) => (
          <View style={styles.playerRow}>
            <View style={styles.playerIndex}>
              <Text style={styles.playerIndexText}>{index + 1}</Text>
            </View>
            <Text style={styles.playerName}>{item}</Text>
            <TouchableOpacity onPress={() => removePlayer(index)} style={styles.removeBtn}>
              <Text style={styles.removeBtnText}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Aucun joueur ajouté pour l'instant…</Text>
        }
      />

      <View style={styles.footer}>
        <Text style={styles.count}>{players.length} joueur{players.length !== 1 ? "s" : ""}</Text>
        <TouchableOpacity
          style={[styles.nextBtn, players.length < 3 && styles.nextBtnDisabled]}
          onPress={handleNext}
          disabled={players.length < 3}
        >
          <Text style={styles.nextBtnText}>Configurer les rôles →</Text>
        </TouchableOpacity>
      </View>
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 32,
  },
  backBtn: { padding: 4 },
  backText: { color: "#9B59B6", fontSize: 16, fontWeight: "600" },
  step: { color: "#444", fontSize: 13, fontWeight: "600" },
  title: {
    fontSize: 48,
    fontWeight: "900",
    color: "#FFF",
    letterSpacing: -1,
    marginBottom: 8,
  },
  subtitle: { color: "#666", fontSize: 15, marginBottom: 28 },
  inputRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },
  input: {
    flex: 1,
    backgroundColor: "#1A1A1A",
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 14,
    color: "#FFF",
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#2A2A2A",
  },
  addBtn: {
    backgroundColor: "#9B59B6",
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  addBtnText: { color: "#FFF", fontSize: 28, fontWeight: "300", marginTop: -2 },
  list: { flex: 1 },
  playerRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    gap: 14,
  },
  playerIndex: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: "#2A2A2A",
    alignItems: "center",
    justifyContent: "center",
  },
  playerIndexText: { color: "#9B59B6", fontSize: 13, fontWeight: "700" },
  playerName: { flex: 1, color: "#FFF", fontSize: 16, fontWeight: "600" },
  removeBtn: { padding: 4 },
  removeBtnText: { color: "#555", fontSize: 16 },
  empty: { color: "#333", fontSize: 15, textAlign: "center", marginTop: 40 },
  footer: {
    paddingVertical: 20,
    gap: 12,
    alignItems: "center",
  },
  count: { color: "#666", fontSize: 14 },
  nextBtn: {
    backgroundColor: "#9B59B6",
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 50,
    width: "100%",
    alignItems: "center",
  },
  nextBtnDisabled: { backgroundColor: "#2A2A2A" },
  nextBtnText: { color: "#FFF", fontSize: 16, fontWeight: "700", letterSpacing: 0.5 },
});
