export type GameScreen =
  | 'TITLE_MENU'
  | 'MEMORIZE'
  | 'TRAVEL'
  | 'SHOPPING'
  | 'CHECKOUT'
  | 'RESULT'
  | 'SANDBOX'
  | 'LEADERBOARD';

export type FractionShape = 'circle' | 'bar' | 'bag';

export interface FractionValue {
  numerator: number;
  denominator: number;
}

export interface WarungCatalogItem {
  id: string;
  name: string;
  unit: string;
  kind: 'whole' | 'fraction';
  shape?: FractionShape;
  defaultDenominator?: number;
  maxWholeQty?: number;
  pricePerUnit: number; // for whole: per 1 unit; for fraction: per 1 whole (or per step)
  accentColor: string;
  secondaryColor: string;
  description: string;
}

export interface ShoppingTask {
  itemId: string;
  itemName: string;
  unit: string;
  kind: 'whole' | 'fraction';
  targetWholeQty?: number;
  targetFraction?: FractionValue;
  shape?: FractionShape;
  accentColor: string;
  secondaryColor: string;
  spokenLabel: string;
  displayLabel: string;
  subtotal: number;
}

export interface RoadQuizGate {
  id: string;
  prompt: string;
  topic: 'Bilangan Bulat' | 'Pecahan';
  options: string[];
  correctIndex: number;
  explanation: string;
  visualType?: 'numberline' | 'fraction';
  visualFraction?: FractionValue;
  visualNumberLine?: { min: number; max: number; highlight?: number; missing?: number };
}

export interface CheckoutQuestion {
  id: string;
  topic: 'Pecahan' | 'Bilangan Bulat';
  prompt: string;
  hintText: string;
  options: { label: string; value: string }[];
  correctValue: string;
  explanation: string;
  visualAid?:
    | {
        type: 'fraction_add';
        a: FractionValue;
        b: FractionValue;
        op: '+' | '-';
      }
    | {
        type: 'fraction_compare';
        a: FractionValue;
        b: FractionValue;
      }
    | {
        type: 'money_change';
        paid: number;
        total: number;
      }
    | {
        type: 'number_blocks';
        a: number;
        b: number;
        op: '+' | '-';
      };
}

export interface LevelConfig {
  id: number;
  name: string;
  difficultyLabel: string;
  topicSummary: string;
  memorizeSeconds: number;
  shoppingSeconds: number;
  itemCount: number;
  roadLength: number;
  obstacleSpeed: number;
  description: string;
}

export interface ActiveMission {
  level: LevelConfig;
  playerName: string;
  tasks: ShoppingTask[];
  roadGates: RoadQuizGate[];
  checkoutQuestions: CheckoutQuestion[];
  paidAmount: number;
  totalBill: number;
}

export interface MissionScoreBreakdown {
  shoppingAccuracyPoints: number;
  travelBonusPoints: number;
  mathBonusPoints: number;
  noPeekBonus: number;
  totalScore: number;
  stars: 1 | 2 | 3;
  correctItemsCount: number;
  totalItemsCount: number;
  correctMathCount: number;
  totalMathCount: number;
}

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  levelId: number;
  levelName: string;
  score: number;
  stars: 1 | 2 | 3;
  dateIso: string;
}
