export type Role = "civil" | "imposteur" | "mrwhite";

export interface Player {
  id: string;
  name: string;
  role: Role;
  word: string | null;
  isEliminated: boolean;
}

export interface GameConfig {
  playerNames: string[];
  nbCivils: number;
  nbImposteurs: number;
  nbMrWhite: number;
}

export type GameScreen =
  | "home"
  | "addPlayers"
  | "configRoles"
  | "revealRoles"
  | "playing"
  | "vote"
  | "mrwhiteGuess"
  | "gameOver";

export interface GameState {
  screen: GameScreen;
  players: Player[];
  civilWord: string;
  imposteurWord: string;
  currentRevealIndex: number;
  showingCard: boolean;
  firstPlayer: Player | null;
  eliminatedPlayer: Player | null;
  winner: "civils" | "imposteurs" | "mrwhite" | null;
  mrWhiteGuess: string;
  mrWhiteBeingEliminated: Player | null;
}
