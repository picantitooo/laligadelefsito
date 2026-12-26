
export type Match = {
  id: number;
  winners: string[];
  losers: string[];
  abandonedBy?: string;
};

export const matches: Match[] = [
  {
    id: 1,
    winners: ["Pantera", "Gabriel", "Valcra", "Pol"],
    losers: ["Pulse", "rek", "Fabri", "Piero ★"],
  },

  {
    id: 2,
    winners: ["Piero ★", "Fabri", "rek", "Pulse"],
    losers: ["Pantera", "Valcra", "Gabriel", "Pol"],
    abandonedBy: "Gabriel"
  }
];
