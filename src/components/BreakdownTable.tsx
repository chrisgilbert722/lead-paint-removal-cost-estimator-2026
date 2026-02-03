import { LeadPaintResult } from '../logic/leadPaintCalculations';

interface BreakdownTableProps {
    result: LeadPaintResult;
}

export default function BreakdownTable({ result }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Category</th>
                        <th>Low Estimate</th>
                        <th>High Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Labor Cost</td>
                        <td>{formatCurrency(result.laborLow)}</td>
                        <td>{formatCurrency(result.laborHigh)}</td>
                    </tr>
                    <tr>
                        <td>Materials Cost</td>
                        <td>{formatCurrency(result.materialsLow)}</td>
                        <td>{formatCurrency(result.materialsHigh)}</td>
                    </tr>
                    {(result.testingLow > 0 || result.testingHigh > 0) && (
                        <tr>
                            <td>Lead Testing & Inspection</td>
                            <td>{formatCurrency(result.testingLow)}</td>
                            <td>{formatCurrency(result.testingHigh)}</td>
                        </tr>
                    )}
                    {(result.disposalLow > 0 || result.disposalHigh > 0) && (
                        <tr>
                            <td>Hazmat Disposal</td>
                            <td>{formatCurrency(result.disposalLow)}</td>
                            <td>{formatCurrency(result.disposalHigh)}</td>
                        </tr>
                    )}
                    <tr style={{ fontWeight: 600 }}>
                        <td>Total Estimated Cost</td>
                        <td>{formatCurrency(result.totalLow)}</td>
                        <td>{formatCurrency(result.totalHigh)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
