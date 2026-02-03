export interface LeadPaintInput {
    homeSize: 'small' | 'medium' | 'large' | 'xlarge';
    surfaceArea: 'limited' | 'moderate' | 'extensive' | 'wholehouse';
    abatementMethod: 'encapsulation' | 'enclosure' | 'removal' | 'replacement';
    surfaceType: 'woodwork' | 'walls' | 'doors' | 'mixed';
    testingNeeded: 'yes' | 'no';
    hazmatDisposal: 'included' | 'additional';
    region: 'low' | 'average' | 'high';
}

export interface LeadPaintResult {
    laborLow: number;
    laborHigh: number;
    materialsLow: number;
    materialsHigh: number;
    testingLow: number;
    testingHigh: number;
    disposalLow: number;
    disposalHigh: number;
    totalLow: number;
    totalHigh: number;
}

export const defaultValues: LeadPaintInput = {
    homeSize: 'medium',
    surfaceArea: 'moderate',
    abatementMethod: 'encapsulation',
    surfaceType: 'mixed',
    testingNeeded: 'yes',
    hazmatDisposal: 'included',
    region: 'average'
};

export function calculateLeadPaintCost(input: LeadPaintInput): LeadPaintResult {
    // Base labor costs per square foot of affected area
    const methodLaborCosts: Record<string, { low: number; high: number }> = {
        encapsulation: { low: 8, high: 15 },
        enclosure: { low: 10, high: 18 },
        removal: { low: 15, high: 30 },
        replacement: { low: 20, high: 40 }
    };

    // Surface area estimates in square feet
    const surfaceAreaSqFt: Record<string, { low: number; high: number }> = {
        limited: { low: 50, high: 100 },
        moderate: { low: 150, high: 300 },
        extensive: { low: 400, high: 700 },
        wholehouse: { low: 800, high: 1500 }
    };

    // Home size multiplier (affects containment and prep)
    const homeSizeMultiplier: Record<string, number> = {
        small: 0.85,
        medium: 1.0,
        large: 1.2,
        xlarge: 1.4
    };

    // Surface type complexity multiplier
    const surfaceTypeMultiplier: Record<string, number> = {
        woodwork: 1.2,
        walls: 0.9,
        doors: 1.0,
        mixed: 1.1
    };

    // Regional cost adjustment
    const regionMultiplier: Record<string, number> = {
        low: 0.8,
        average: 1.0,
        high: 1.3
    };

    // Get base values
    const methodCosts = methodLaborCosts[input.abatementMethod];
    const areaSqFt = surfaceAreaSqFt[input.surfaceArea];
    const sizeMultiplier = homeSizeMultiplier[input.homeSize];
    const surfaceMultiplier = surfaceTypeMultiplier[input.surfaceType];
    const regionMult = regionMultiplier[input.region];

    // Calculate labor costs
    const laborLow = Math.round(methodCosts.low * areaSqFt.low * sizeMultiplier * surfaceMultiplier * regionMult);
    const laborHigh = Math.round(methodCosts.high * areaSqFt.high * sizeMultiplier * surfaceMultiplier * regionMult);

    // Materials costs (percentage of labor, varies by method)
    const materialRatios: Record<string, { low: number; high: number }> = {
        encapsulation: { low: 0.3, high: 0.4 },
        enclosure: { low: 0.4, high: 0.5 },
        removal: { low: 0.2, high: 0.25 },
        replacement: { low: 0.5, high: 0.6 }
    };
    const matRatio = materialRatios[input.abatementMethod];
    const materialsLow = Math.round(laborLow * matRatio.low);
    const materialsHigh = Math.round(laborHigh * matRatio.high);

    // Testing costs
    let testingLow = 0;
    let testingHigh = 0;
    if (input.testingNeeded === 'yes') {
        // XRF testing or lab analysis
        const testPointCounts: Record<string, number> = {
            limited: 5,
            moderate: 10,
            extensive: 20,
            wholehouse: 35
        };
        const testPoints = testPointCounts[input.surfaceArea];
        testingLow = Math.round((200 + testPoints * 20) * regionMult); // Base inspection + per-point
        testingHigh = Math.round((400 + testPoints * 35) * regionMult);
    }

    // Hazmat disposal costs
    let disposalLow = 0;
    let disposalHigh = 0;
    if (input.abatementMethod === 'removal' || input.abatementMethod === 'replacement') {
        if (input.hazmatDisposal === 'additional') {
            // Extra disposal fees when not included in base price
            const wasteVolumes: Record<string, { low: number; high: number }> = {
                limited: { low: 200, high: 400 },
                moderate: { low: 400, high: 800 },
                extensive: { low: 800, high: 1500 },
                wholehouse: { low: 1500, high: 3000 }
            };
            const waste = wasteVolumes[input.surfaceArea];
            disposalLow = Math.round(waste.low * regionMult);
            disposalHigh = Math.round(waste.high * regionMult);
        }
    }

    // Calculate totals
    const totalLow = laborLow + materialsLow + testingLow + disposalLow;
    const totalHigh = laborHigh + materialsHigh + testingHigh + disposalHigh;

    return {
        laborLow,
        laborHigh,
        materialsLow,
        materialsHigh,
        testingLow,
        testingHigh,
        disposalLow,
        disposalHigh,
        totalLow,
        totalHigh
    };
}
