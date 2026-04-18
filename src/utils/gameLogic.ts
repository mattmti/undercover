import { Player, Role, GameConfig } from "../types/game";
import { wordPairs } from "../data/words";

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

export function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function assignRoles(config: GameConfig): {
  players: Player[];
  civilWord: string;
  imposteurWord: string;
} {
  const pair = wordPairs[Math.floor(Math.random() * wordPairs.length)];

  const roles: Role[] = [
    ...Array(config.nbCivils).fill("civil"),
    ...Array(config.nbImposteurs).fill("imposteur"),
    ...Array(config.nbMrWhite).fill("mrwhite"),
  ];

  const shuffledRoles = shuffle(roles);

  const players: Player[] = config.playerNames.map((name, index) => ({
    id: generateId(),
    name,
    role: shuffledRoles[index],
    word:
      shuffledRoles[index] === "civil"
        ? pair.civil
        : shuffledRoles[index] === "imposteur"
        ? pair.imposteur
        : null,
    isEliminated: false,
  }));

  return {
    players: shuffle(players),
    civilWord: pair.civil,
    imposteurWord: pair.imposteur,
  };
}

export function getActivePlayers(players: Player[]): Player[] {
  return players.filter((p) => !p.isEliminated);
}

export function checkWinCondition(
  players: Player[]
): "civils" | "imposteurs" | "mrwhite" | null {
  const active = getActivePlayers(players);
  const activeCivils = active.filter((p) => p.role === "civil");
  const activeImposteurs = active.filter((p) => p.role === "imposteur");
  const activeMrWhite = active.filter((p) => p.role === "mrwhite");

  // Plus aucun imposteur ni mrwhite → civils gagnent
  if (activeImposteurs.length === 0 && activeMrWhite.length === 0) {
    return "civils";
  }

  // Plus aucun civil → imposteurs ou mrwhite gagnent
  if (activeCivils.length === 0) {
    if (activeImposteurs.length === 0) return "mrwhite";
    if (activeMrWhite.length === 0) return "imposteurs";
    // Mix imposteurs + mrwhite : imposteurs gagnent
    return "imposteurs";
  }

  // Imposteurs en majorité ou égalité avec civils (sans mrwhite)
  if (
    activeMrWhite.length === 0 &&
    activeImposteurs.length >= activeCivils.length
  ) {
    return "imposteurs";
  }

  // MrWhite seul reste (sans imposteurs)
  if (activeImposteurs.length === 0 && activeMrWhite.length > 0 && activeCivils.length > 0) {
    // MrWhite doit être éliminé pour gagner → pas encore gagné
    return null;
  }

  return null;
}

export function pickRandomFirstPlayer(players: Player[]): Player {
  const nonMrWhite = getActivePlayers(players).filter(
    (p) => p.role !== "mrwhite"
  );
  const pool = nonMrWhite.length > 0 ? nonMrWhite : getActivePlayers(players);
  return pool[Math.floor(Math.random() * pool.length)];
}

export function getRoleLabel(role: Role): string {
  switch (role) {
    case "civil":
      return "Civil";
    case "imposteur":
      return "Imposteur";
    case "mrwhite":
      return "Mr White";
  }
}

export function getRoleEmoji(role: Role): string {
  switch (role) {
    case "civil":
      return "👤";
    case "imposteur":
      return "🕵️";
    case "mrwhite":
      return "👁️";
  }
}
