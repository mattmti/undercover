import React, { useState } from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import HomeScreen from "./src/screens/HomeScreen";
import AddPlayersScreen from "./src/screens/AddPlayersScreen";
import ConfigRolesScreen from "./src/screens/ConfigRolesScreen";
import RevealRolesScreen from "./src/screens/RevealRolesScreen";
import PlayingScreen from "./src/screens/PlayingScreen";
import GameOverScreen from "./src/screens/GameOverScreen";
import {
  VoteScreen,
  RevealEliminatedScreen,
  MrWhiteGuessScreen,
} from "./src/screens/VoteScreens";
import { GameState, GameScreen, Player, GameConfig } from "./src/types/game";
import {
  assignRoles,
  pickRandomFirstPlayer,
  checkWinCondition,
  getActivePlayers,
} from "./src/utils/gameLogic";

const initialState: GameState = {
  screen: "home",
  players: [],
  civilWord: "",
  imposteurWord: "",
  currentRevealIndex: 0,
  showingCard: false,
  firstPlayer: null,
  eliminatedPlayer: null,
  winner: null,
  mrWhiteGuess: "",
  mrWhiteBeingEliminated: null,
};

export default function App() {
  const [state, setState] = useState<GameState>(initialState);
  const [playerNames, setPlayerNames] = useState<string[]>([]);

  const goTo = (screen: GameScreen) => setState((s) => ({ ...s, screen }));

  // HOME → ADD PLAYERS
  const handleStart = () => goTo("addPlayers");

  // ADD PLAYERS → CONFIG ROLES
  const handlePlayersReady = (names: string[]) => {
    setPlayerNames(names);
    goTo("configRoles");
  };

  // CONFIG ROLES → REVEAL ROLES
  const handleConfigDone = (config: GameConfig) => {
    const { players, civilWord, imposteurWord } = assignRoles(config);
    setState((s) => ({
      ...s,
      screen: "revealRoles",
      players,
      civilWord,
      imposteurWord,
      currentRevealIndex: 0,
      firstPlayer: null,
      eliminatedPlayer: null,
      winner: null,
    }));
  };

  // ALL ROLES REVEALED → PLAYING
  const handleAllRevealed = () => {
    const first = pickRandomFirstPlayer(state.players);
    setState((s) => ({ ...s, screen: "playing", firstPlayer: first }));
  };

  // PLAYING → VOTE
  const handleVote = () => goTo("vote");

  // VOTE → REVEAL ELIMINATED
  const handleEliminate = (player: Player) => {
    const updatedPlayers = state.players.map((p) =>
      p.id === player.id ? { ...p, isEliminated: true } : p
    );
    setState((s) => ({
      ...s,
      players: updatedPlayers,
      eliminatedPlayer: player,
      screen: "vote", // Will be overridden below
    }));

    // Check if Mr White
    if (player.role === "mrwhite") {
      setState((s) => ({
        ...s,
        players: updatedPlayers,
        eliminatedPlayer: player,
        mrWhiteBeingEliminated: player,
        screen: "vote",
      }));
      // Show reveal first
      setTimeout(() => {
        setState((s) => ({ ...s, screen: "vote", eliminatedPlayer: player }));
      }, 0);
    }

    setState((s) => ({
      ...s,
      players: updatedPlayers,
      eliminatedPlayer: player,
      screen: "vote",
    }));

    // Navigate to reveal
    setState((s) => ({ ...s, players: updatedPlayers, eliminatedPlayer: player, screen: "vote" }));

    // Actually go to reveal
    setState({
      ...state,
      players: updatedPlayers,
      eliminatedPlayer: player,
      screen: "vote",
    });

    // Clean navigation
    setState((prev) => ({
      ...prev,
      players: updatedPlayers,
      eliminatedPlayer: player,
      mrWhiteBeingEliminated: player.role === "mrwhite" ? player : prev.mrWhiteBeingEliminated,
      screen: "vote",
    }));

    // Show reveal screen
    setState((prev) => ({
      ...prev,
      players: updatedPlayers,
      eliminatedPlayer: player,
      screen: player.role === "mrwhite" ? "vote" : "vote",
    }));

    // Final clean set
    setState((prev) => ({
      ...prev,
      players: updatedPlayers,
      eliminatedPlayer: player,
      mrWhiteBeingEliminated: player.role === "mrwhite" ? player : null,
      screen: "vote",
    }));
  };

  // Simple clean eliminate handler
  const eliminate = (player: Player) => {
    const updatedPlayers = state.players.map((p) =>
      p.id === player.id ? { ...p, isEliminated: true } : p
    );
    setState((prev) => ({
      ...prev,
      players: updatedPlayers,
      eliminatedPlayer: player,
      mrWhiteBeingEliminated: player.role === "mrwhite" ? player : null,
      screen: "revealEliminated" as any,
    }));
  };

  // After reveal → check win or continue
  const handleAfterReveal = () => {
    const { eliminatedPlayer, players } = state;
    if (eliminatedPlayer?.role === "mrwhite") {
      // Mr White guesses
      setState((s) => ({ ...s, screen: "mrwhiteGuess" as any }));
      return;
    }
    checkAndContinue(players);
  };

  const checkAndContinue = (players: Player[]) => {
    const win = checkWinCondition(players);
    if (win) {
      setState((s) => ({ ...s, winner: win, screen: "gameOver" }));
    } else {
      const first = pickRandomFirstPlayer(players);
      setState((s) => ({ ...s, firstPlayer: first, screen: "playing" }));
    }
  };

  // Mr White guess result
  const handleMrWhiteGuess = (correct: boolean) => {
    if (correct) {
      // Mr White wins!
      setState((s) => ({ ...s, winner: "mrwhite", screen: "gameOver" }));
    } else {
      // Wrong guess → eliminate Mr White for real and check win
      checkAndContinue(state.players);
    }
  };

  // GAME OVER → REPLAY or HOME
  const handlePlayAgain = () => {
    setState({ ...initialState, screen: "addPlayers" });
    setPlayerNames([]);
  };

  // Rejouer avec les mêmes joueurs → on repart directement sur configRoles
  const handlePlayAgainSamePlayers = () => {
    setState({ ...initialState, screen: "configRoles" as any });
  };

  const handleHome = () => setState(initialState);

  const screen = (state.screen as string);

  return (
    <SafeAreaView style={styles.safe}>
      {screen === "home" && <HomeScreen onStart={handleStart} />}

      {screen === "addPlayers" && (
        <AddPlayersScreen
          onNext={handlePlayersReady}
          onBack={() => goTo("home")}
        />
      )}

      {screen === "configRoles" && (
        <ConfigRolesScreen
          playerNames={playerNames}
          onStart={handleConfigDone}
          onBack={() => goTo("addPlayers")}
        />
      )}

      {screen === "revealRoles" && (
        <RevealRolesScreen
          players={state.players}
          onAllRevealed={handleAllRevealed}
        />
      )}

      {screen === "playing" && state.firstPlayer && (
        <PlayingScreen
          players={state.players}
          firstPlayer={state.firstPlayer}
          onVote={handleVote}
        />
      )}

      {screen === "vote" && (
        <VoteScreen
          players={state.players}
          onEliminate={eliminate}
          onCancel={() => goTo("playing")}
        />
      )}

      {screen === "revealEliminated" && state.eliminatedPlayer && (
        <RevealEliminatedScreen
          player={state.eliminatedPlayer}
          onContinue={handleAfterReveal}
        />
      )}

      {screen === "mrwhiteGuess" && state.eliminatedPlayer && (
        <MrWhiteGuessScreen
          player={state.eliminatedPlayer}
          civilWord={state.civilWord}
          onGuess={handleMrWhiteGuess}
        />
      )}

      {screen === "gameOver" && state.winner && (
        <GameOverScreen
          winner={state.winner}
          players={state.players}
          civilWord={state.civilWord}
          imposteurWord={state.imposteurWord}
          onPlayAgain={handlePlayAgain}
          onPlayAgainSamePlayers={handlePlayAgainSamePlayers}
          onHome={handleHome}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#0D0D0D",
  },
});