import { LeadPaintInput } from '../logic/leadPaintCalculations';

interface InputCardProps {
    values: LeadPaintInput;
    onChange: (values: LeadPaintInput) => void;
}

export default function InputCard({ values, onChange }: InputCardProps) {
    const update = (field: keyof LeadPaintInput, value: string) => {
        onChange({ ...values, [field]: value });
    };

    return (
        <div className="card">
            <div className="form-group">
                <label htmlFor="homeSize">Home Size</label>
                <select
                    id="homeSize"
                    value={values.homeSize}
                    onChange={(e) => update('homeSize', e.target.value)}
                >
                    <option value="small">Small (under 1,200 sq ft)</option>
                    <option value="medium">Medium (1,200–2,000 sq ft)</option>
                    <option value="large">Large (2,000–3,000 sq ft)</option>
                    <option value="xlarge">Extra Large (3,000+ sq ft)</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="surfaceArea">Affected Surface Area</label>
                <select
                    id="surfaceArea"
                    value={values.surfaceArea}
                    onChange={(e) => update('surfaceArea', e.target.value)}
                >
                    <option value="limited">Limited (few window sills/trim pieces)</option>
                    <option value="moderate">Moderate (several rooms' trim/doors)</option>
                    <option value="extensive">Extensive (most interior surfaces)</option>
                    <option value="wholehouse">Whole House (all painted surfaces)</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="abatementMethod">Abatement Method</label>
                <select
                    id="abatementMethod"
                    value={values.abatementMethod}
                    onChange={(e) => update('abatementMethod', e.target.value)}
                >
                    <option value="encapsulation">Encapsulation (paint over with sealant)</option>
                    <option value="enclosure">Enclosure (cover with new material)</option>
                    <option value="removal">Removal (strip paint completely)</option>
                    <option value="replacement">Replacement (remove & replace components)</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="surfaceType">Primary Surface Type</label>
                <select
                    id="surfaceType"
                    value={values.surfaceType}
                    onChange={(e) => update('surfaceType', e.target.value)}
                >
                    <option value="woodwork">Woodwork/Trim (baseboards, crown, window frames)</option>
                    <option value="walls">Walls (plaster or drywall)</option>
                    <option value="doors">Doors & Frames</option>
                    <option value="mixed">Mixed Surfaces</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="testingNeeded">Lead Testing Needed?</label>
                <select
                    id="testingNeeded"
                    value={values.testingNeeded}
                    onChange={(e) => update('testingNeeded', e.target.value)}
                >
                    <option value="yes">Yes – Include inspection & testing</option>
                    <option value="no">No – Already tested/confirmed</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="hazmatDisposal">Hazmat Disposal</label>
                <select
                    id="hazmatDisposal"
                    value={values.hazmatDisposal}
                    onChange={(e) => update('hazmatDisposal', e.target.value)}
                >
                    <option value="included">Included in contractor quote</option>
                    <option value="additional">Additional cost (separate disposal)</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="region">Your Region (Cost of Living)</label>
                <select
                    id="region"
                    value={values.region}
                    onChange={(e) => update('region', e.target.value)}
                >
                    <option value="low">Low Cost Area (rural/small town)</option>
                    <option value="average">Average Cost Area</option>
                    <option value="high">High Cost Area (major metro)</option>
                </select>
            </div>
        </div>
    );
}
