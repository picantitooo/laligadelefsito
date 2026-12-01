
export type Match = {
  id: number;
  winners: string[];
  losers: string[];
  abandonedBy?: string;
};

export const matches: Match[] = [
  {
    id: 1,
    winners: ["Piero", "Sheva", "Pulse", "Pol"],
    losers: ["PALS", "Tarasexo", "Valcra", "rek"]
  },
  {
    id: 2,
    winners: ["Tarasexo", "Piero", "Pol", "rek"],
    losers: ["Pulse", "Sheva", "PALS", "Valcra"],
    abandonedBy: "Pulse"
  },
  {
    id: 3,
    winners: ["Sheva", "Chinefe", "Pol", "Tarasexo"],
    losers: ["Piero", "Pulse", "PALS", "Valcra"],
  },
    {
    id: 4,
    winners: ["Gabriel", "Pol", "Valcra", "Chinefe"],
    losers: ["Tarasexo", "Pulse", "Sheva", "Piero"],
  },
  {
    id: 5,
    winners: ["Gabriel", "Pol", "Valcra", "Pantera"],
    losers: ["Chinefe", "Sheva", "Sheva", "Piero"],
  },
];
