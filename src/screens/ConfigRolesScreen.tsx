import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { GameConfig } from "../types/game";

interface ConfigRolesScreenProps {
  playerNames: string[];
  onStart: (config: GameConfig) => void;
  onBack: () => void;
}

function Counter({
  label,
  emoji,
  value,
  onIncrease,
  onDecrease,
  min,
  color,
}: {
  label: string;
  emoji: string;
  value: number;
  onIncrease: () => void;
  onDecrease: () => void;
  min: number;
  color: string;
}) {
  return (
    <View style={styles.counterCard}>
      <View style={styles.counterLeft}>
        <Text style={styles.counterEmoji}>{emoji}</Text>
        <View>
          <Text style={styles.counterLabel}>{label}</Text>
        </View>
      </View>
      <View style={styles.counterControls}>
        <TouchableOpacity
          style={[styles.counterBtn, value <= min && styles.counterBtnDisabled]}
          onPress={onDecrease}
          disabled={value <= min}
        >
          <Text style={styles.counterBtnText}>−</Text>
        </TouchableOpacity>
        <Text style={[styles.counterValue, { color }]}>{value}</Text>
        <TouchableOpacity style={styles.counterBtn} onPress={onIncrease}>
          <Text style={styles.counterBtnText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function ConfigRolesScreen({
  playerNames,
  onStart,
  onBack,
}: ConfigRolesScreenProps) {
  const total = playerNames.length;
  const [nbImposteurs, setNbImposteurs] = useState(1);
  const [nbMrWhite, setNbMrWhite] = useState(0);
  const nbCivils = total - nbImposteurs - nbMrWhite;

  const isValid = nbCivils >= 1 && nbImposteurs >= 1 && nbCivils + nbImposteurs + nbMrWhite === total;

  const handleStart = () => {
    if (!isValid) {
      Alert.alert("Configuration invalide", "Il doit y avoir au moins 1 civil et 1 imposteur.");
      return;
    }
    onStart({ playerNames, nbCivils, nbImposteurs, nbMrWhite });
  };

  const changeImposteurs = (delta: number) => {
    const next = nbImposteurs + delta;
    if (next < 1 || next + nbMrWhite >= total) return;
    setNbImposteurs(next);
  };

  const changeMrWhite = (delta: number) => {
    const next = nbMrWhite + delta;
    if (next < 0 || next + nbImposteurs >= total) return;
    setNbMrWhite(next);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backText}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.step}>Étape 2 / 2</Text>
      </View>

      <Text style={styles.title}>Rôles</Text>
      <Text style={styles.subtitle}>{total} joueurs au total</Text>

      <View style={styles.cards}>
        <Counter
          label="Civils"
          emoji="👤"
          value={nbCivils}
          min={1}
          color="#4CAF50"
          onIncrease={() => {}}
          onDecrease={() => {}}
        />
        <Counter
          label="Imposteurs"
          emoji="🕵️"
          value={nbImposteurs}
          min={1}
          color="#E74C3C"
          onIncrease={() => changeImposteurs(1)}
          onDecrease={() => changeImposteurs(-1)}
        />
        <Counter
          label="Mr White"
          emoji="👁️"
          value={nbMrWhite}
          min={0}
          color="#F39C12"
          onIncrease={() => changeMrWhite(1)}
          onDecrease={() => changeMrWhite(-1)}
        />
      </View>

      <View style={styles.repartition}>
        <Text style={styles.repartitionLabel}>Répartition</Text>
        <View style={styles.bar}>
          <View style={[styles.barSegment, { flex: nbCivils, backgroundColor: "#4CAF50" }]} />
          <View style={[styles.barSegment, { flex: nbImposteurs, backgroundColor: "#E74C3C" }]} />
          {nbMrWhite > 0 && (
            <View style={[styles.barSegment, { flex: nbMrWhite, backgroundColor: "#F39C12" }]} />
          )}
        </View>
        <View style={styles.barLegend}>
          <Text style={[styles.barLegendText, { color: "#4CAF50" }]}>{nbCivils} civil{nbCivils > 1 ? "s" : ""}</Text>
          <Text style={[styles.barLegendText, { color: "#E74C3C" }]}>{nbImposteurs} imposteur{nbImposteurs > 1 ? "s" : ""}</Text>
          {nbMrWhite > 0 && <Text style={[styles.barLegendText, { color: "#F39C12" }]}>{nbMrWhite} Mr White</Text>}
        </View>
      </View>

      <View style={styles.info}>
        <Text style={styles.infoText}>
          💡 Les civils ont un mot commun. Les imposteurs ont un mot proche mais différent. Mr White n'a aucun mot.
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.startBtn, !isValid && styles.startBtnDisabled]}
        onPress={handleStart}
        disabled={!isValid}
      >
        <Text style={styles.startBtnText}>DISTRIBUER LES RÔLES</Text>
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
  subtitle: { color: "#666", fontSize: 15, marginBottom: 32 },
  cards: { gap: 14, marginBottom: 32 },
  counterCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#1A1A1A",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: "#2A2A2A",
  },
  counterLeft: { flexDirection: "row", alignItems: "center", gap: 14 },
  counterEmoji: { fontSize: 24 },
  counterLabel: { color: "#FFF", fontSize: 17, fontWeight: "700" },
  counterControls: { flexDirection: "row", alignItems: "center", gap: 20 },
  counterBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#2A2A2A",
    alignItems: "center",
    justifyContent: "center",
  },
  counterBtnDisabled: { opacity: 0.3 },
  counterBtnText: { color: "#FFF", fontSize: 20, fontWeight: "300" },
  counterValue: { fontSize: 24, fontWeight: "900", minWidth: 28, textAlign: "center" },
  repartition: { marginBottom: 24 },
  repartitionLabel: { color: "#555", fontSize: 13, fontWeight: "600", letterSpacing: 1, marginBottom: 10 },
  bar: { flexDirection: "row", height: 8, borderRadius: 4, overflow: "hidden", gap: 2 },
  barSegment: { borderRadius: 4 },
  barLegend: { flexDirection: "row", gap: 16, marginTop: 8 },
  barLegendText: { fontSize: 13, fontWeight: "600" },
  info: {
    backgroundColor: "#1A1A1A",
    borderRadius: 14,
    padding: 16,
    marginBottom: 32,
  },
  infoText: { color: "#666", fontSize: 14, lineHeight: 20 },
  startBtn: {
    backgroundColor: "#9B59B6",
    paddingVertical: 18,
    borderRadius: 50,
    alignItems: "center",
    shadowColor: "#9B59B6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
  },
  startBtnDisabled: { backgroundColor: "#2A2A2A", shadowOpacity: 0 },
  startBtnText: { color: "#FFF", fontSize: 16, fontWeight: "800", letterSpacing: 2 },
});
