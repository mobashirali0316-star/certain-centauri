export type SplitMethod = 'equal' | 'size' | 'custom';

export interface FeatureItem {
  id: string;
  name: string;
  enabled: boolean;
}

export interface Roommate {
  id: string;
  name: string;
  roomName: string;
  sqft: number;
  hasPrivateBath?: boolean;
  hasWalkInCloset?: boolean;
  hasPrivateBalcony?: boolean;
  hasGarageParking?: boolean;
  customPerkName?: string;
  customPerkScore?: number;
  features?: FeatureItem[];
}

export interface UtilityItem {
  id: string;
  name: string;
  amount: number;
  includedInRent: boolean;
}

export interface FactorWeights {
  sqftWeight: number;      // e.g. 40
  bathroomWeight: number;  // e.g. 25
  closetWeight: number;    // e.g. 15
  outdoorWeight: number;   // e.g. 10
  parkingWeight: number;   // e.g. 10
}

export interface RoommateResult {
  id: string;
  name: string;
  roomName: string;
  rentShare: number;
  utilityShare: number;
  totalShare: number;
  percentageOfRent: number;
  score: number;
  explanation: string;
}

export interface CalculationResult {
  roommateResults: RoommateResult[];
  totalRent: number;
  totalUtilities: number;
  grandTotal: number;
  method: SplitMethod;
}

export interface CalculatorLabels {
  roommateFallback?: string;
  bedroomFallback?: string;
  equalExplanation?: string;
  sizeExplanationTemplate?: string;
  customExplanationTemplate?: string;
  privateBath?: string;
  walkInCloset?: string;
  privateBalcony?: string;
  garageSpot?: string;
}

/**
 * Calculates rent and utilities split cleanly based on selected method and weights.
 */
export function calculateSplit(
  totalRent: number,
  roommates: Roommate[],
  utilities: UtilityItem[],
  method: SplitMethod = 'equal',
  weights: FactorWeights,
  labels?: CalculatorLabels
): CalculationResult {
  const n = roommates.length;
  if (n === 0 || totalRent <= 0) {
    return {
      roommateResults: [],
      totalRent,
      totalUtilities: 0,
      grandTotal: totalRent,
      method,
    };
  }

  // Utilities Total
  const activeUtilities = utilities.filter(u => u.includedInRent && u.amount > 0);
  const totalUtilities = activeUtilities.reduce((acc, u) => acc + u.amount, 0);
  const utilitySharePerPerson = n > 0 ? totalUtilities / n : 0;

  let results: RoommateResult[] = [];

  if (method === 'equal') {
    const equalRent = totalRent / n;
    results = roommates.map(r => ({
      id: r.id,
      name: r.name || labels?.roommateFallback || 'Roommate',
      roomName: r.roomName || labels?.bedroomFallback || 'Bedroom',
      rentShare: equalRent,
      utilityShare: utilitySharePerPerson,
      totalShare: equalRent + utilitySharePerPerson,
      percentageOfRent: (1 / n) * 100,
      score: 1,
      explanation: labels?.equalExplanation || 'Equal split mode (Total rent ÷ number of roommates).'
    }));
  } else if (method === 'size') {
    const totalSqft = roommates.reduce((sum, r) => sum + Math.max(r.sqft || 1, 1), 0);
    results = roommates.map(r => {
      const roomSqft = Math.max(r.sqft || 1, 1);
      const ratio = roomSqft / totalSqft;
      const rentShare = totalRent * ratio;
      const pct = (ratio * 100).toFixed(1);
      const explanation = labels?.sizeExplanationTemplate
        ? labels.sizeExplanationTemplate
            .replace('{sqft}', String(roomSqft))
            .replace('{totalSqft}', String(totalSqft))
            .replace('{pct}', pct)
        : `Proportional room area (${roomSqft} sq ft / ${totalSqft} total sq ft, ${pct}%).`;
      return {
        id: r.id,
        name: r.name || labels?.roommateFallback || 'Roommate',
        roomName: r.roomName || labels?.bedroomFallback || 'Bedroom',
        rentShare,
        utilityShare: utilitySharePerPerson,
        totalShare: rentShare + utilitySharePerPerson,
        percentageOfRent: ratio * 100,
        score: roomSqft,
        explanation
      };
    });
  } else {
    // Custom Weighted Multi-Factor Split
    const avgSqft = roommates.reduce((sum, r) => sum + Math.max(r.sqft || 1, 1), 0) / n;
    
    // Normalize weights to sum to 100
    const weightSum = weights.sqftWeight + weights.bathroomWeight + weights.closetWeight + weights.outdoorWeight + weights.parkingWeight;
    const normSqft = weightSum > 0 ? weights.sqftWeight / weightSum : 0.4;
    const normBath = weightSum > 0 ? weights.bathroomWeight / weightSum : 0.25;
    const normCloset = weightSum > 0 ? weights.closetWeight / weightSum : 0.15;
    const normOutdoor = weightSum > 0 ? weights.outdoorWeight / weightSum : 0.1;
    const normPark = weightSum > 0 ? weights.parkingWeight / weightSum : 0.1;

    const scoredRoommates = roommates.map(r => {
      const sqftRatio = avgSqft > 0 ? (Math.max(r.sqft || 1, 1) / avgSqft) : 1;
      const bathScore = r.hasPrivateBath ? 1 : 0.3;
      const closetScore = r.hasWalkInCloset ? 1 : 0.5;
      const outdoorScore = r.hasPrivateBalcony ? 1 : 0.2;
      const parkScore = r.hasGarageParking ? 1 : 0.3;
      
      // Calculate dynamic extra features bonus
      const activeCustomFeatures = (r.features || []).filter(f => f.enabled && f.name.trim());
      const customFeaturesScore = activeCustomFeatures.length * 0.3;

      const totalScore = Math.max(
        0.1,
        (sqftRatio * normSqft * 10) +
        (bathScore * normBath * 10) +
        (closetScore * normCloset * 10) +
        (outdoorScore * normOutdoor * 10) +
        (parkScore * normPark * 10) +
        customFeaturesScore
      );

      return { roommate: r, score: totalScore, activeCustomFeatures };
    });

    const totalScoreSum = scoredRoommates.reduce((sum, item) => sum + item.score, 0);

    results = scoredRoommates.map(item => {
      const r = item.roommate;
      const ratio = item.score / totalScoreSum;
      const rentShare = totalRent * ratio;

      const perks: string[] = [];
      if (r.hasPrivateBath) perks.push(labels?.privateBath || 'Private Bath');
      if (r.hasWalkInCloset) perks.push(labels?.walkInCloset || 'Walk-in Closet');
      if (r.hasPrivateBalcony) perks.push(labels?.privateBalcony || 'Private Balcony');
      if (r.hasGarageParking) perks.push(labels?.garageSpot || 'Dedicated Garage');
      item.activeCustomFeatures.forEach(f => perks.push(f.name));

      const perksText = perks.length > 0 ? ` (${perks.join(', ')})` : '';
      const explanation = labels?.customExplanationTemplate
        ? labels.customExplanationTemplate
            .replace('{sqft}', String(r.sqft || 0))
            .replace('{perks}', perksText)
        : `Weighted score combining room size (${r.sqft || 0} sq ft)${perksText}.`;

      return {
        id: r.id,
        name: r.name || labels?.roommateFallback || 'Roommate',
        roomName: r.roomName || labels?.bedroomFallback || 'Bedroom',
        rentShare,
        utilityShare: utilitySharePerPerson,
        totalShare: rentShare + utilitySharePerPerson,
        percentageOfRent: ratio * 100,
        score: item.score,
        explanation
      };
    });
  }

  // 1. Round all shares to 2 decimal places and accumulate sums
  let rentSum = 0;
  let utilitySum = 0;

  const roundedResults = results.map(r => {
    const rentShare = Math.round(r.rentShare * 100) / 100;
    const utilityShare = Math.round(r.utilityShare * 100) / 100;
    rentSum += rentShare;
    utilitySum += utilityShare;
    return {
      ...r,
      rentShare,
      utilityShare,
      totalShare: rentShare + utilityShare,
      percentageOfRent: totalRent > 0 ? (rentShare / totalRent) * 100 : 0,
    };
  });

  // 2. Adjust the last roommate's shares to handle any rounding errors (exact match to totals)
  if (roundedResults.length > 0) {
    const lastIdx = roundedResults.length - 1;
    const rentDiff = totalRent - rentSum;
    const utilityDiff = totalUtilities - utilitySum;

    roundedResults[lastIdx].rentShare = Math.round((roundedResults[lastIdx].rentShare + rentDiff) * 100) / 100;
    roundedResults[lastIdx].utilityShare = Math.round((roundedResults[lastIdx].utilityShare + utilityDiff) * 100) / 100;
    roundedResults[lastIdx].totalShare = roundedResults[lastIdx].rentShare + roundedResults[lastIdx].utilityShare;
    roundedResults[lastIdx].percentageOfRent = totalRent > 0 ? (roundedResults[lastIdx].rentShare / totalRent) * 100 : 0;
  }

  return {
    roommateResults: roundedResults,
    totalRent,
    totalUtilities,
    grandTotal: totalRent + totalUtilities,
    method
  };
}
