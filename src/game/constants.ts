import type { ShipDefinition, ShipId } from './types';

export const boardSize = 10;

export const shipOrder: ShipId[] = ['carrier', 'battleship', 'cruiser', 'submarine', 'destroyer'];

export const shipDefs: Record<ShipId, ShipDefinition> = {
  carrier: { id: 'carrier', length: 5, displayName: 'Cattle Carrier' },
  battleship: { id: 'battleship', length: 4, displayName: 'Bronco Battleship' },
  cruiser: { id: 'cruiser', length: 3, displayName: 'Cowboy Cruiser' },
  submarine: { id: 'submarine', length: 3, displayName: 'Stampede Sub' },
  destroyer: { id: 'destroyer', length: 2, displayName: 'Lasso Destroyer' }
};

export const defaultShips: ShipDefinition[] = shipOrder.map(id => shipDefs[id]);

export const defaultDifficulty = 'easy' as const;
