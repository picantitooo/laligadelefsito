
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
    losers: ["Chinefe", "Sheva", "PALS", "Piero"],
  },

  {
    id: 6,
    winners: ["Piero", "Fabri", "Valcra", "Gabriel"],
    losers: ["Chinefe", "Sheva", "PALS", "Pol"],
  },
  {
    id: 7,
    winners: ["Sheva", "Pol", "Valcra", "Fabri"],
    losers: ["Gabriel", "Piero", "Pantera", "Pulse"],
  },
  {
    id: 8,
    winners: ["Sheva", "Piero", "Valcra", "Gabriel"],
    losers: ["Tarasexo", "Pol", "Pantera", "PALS"],
  },
  {
    id: 9,
    winners: ["Sheva", "Piero", "Fabri", "Tarasexo"],
    losers: ["Gabriel", "Pol", "Pantera", "Valcra"],
  },

  {
    id: 10,
    winners: ["Sheva", "Piero", "Gabriel", "Pulse"],
    losers: ["Tarasexo", "Pol", "PALS", "Valcra"],
  },

  {
    id: 11,
    winners: ["Sheva", "Piero", "Pol", "Pantera"],
    losers: ["Pulse", "Fabri", "Gabriel", "Valcra"],
  },

  {
    id: 12,
    winners: ["Valcra", "Piero", "Pol", "Pantera"],
    losers: ["Pulse", "Fabri", "Gabriel", "Sheva"],
  },

];
