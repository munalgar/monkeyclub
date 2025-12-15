export interface User {
  id: string;
  username: string;
  isOwner: boolean;
  followers: number;
  coins: number;
  avatar: string;
}

export interface TemuItem {
  id: string;
  name: string;
  price: number;
  image: string;
  deliveryTime: number; // in days
}

export interface GameScore {
  userId: string;
  score: number;
  game: string;
}
