export type Suit = 'spades' | 'hearts' | 'clubs' | 'diamonds';
export type Rank = 'A' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K';

export interface CardData {
    rank: Rank;
    suit: Suit;
}

export interface Player {
    id: string;
    name: string;
    stack: number;
    cards?: [CardData, CardData];
    isActive: boolean;
    isDealer: boolean;
    avatarUrl?: string;
    action?: string;
}

export interface HandHistory {
    id: string;
    title: string;
    date: string;
    result: 'win' | 'loss' | 'pending';
    amount: number;
    heroCards: [CardData, CardData];
}
