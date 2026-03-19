import React, { useState } from 'react';

function RoiCalculatorPage() {
  const [purchasePrice, setPurchasePrice] = useState(5000000); // total investment
  const [annualRent, setAnnualRent] = useState(240000);        // yearly rent
  const [annualExpenses, setAnnualExpenses] = useState(60000); // yearly expenses
  const [roi, setRoi] = useState(null);
  const [netIncome, setNetIncome] = useState(null);

  const handleCalculate = (e) => {
    e.preventDefault();

    const price = Number(purchasePrice);
    const rent = Number(annualRent);
    const expenses = Number(annualExpenses);

    if (!price || price <= 0) {
      setRoi(null);
      setNetIncome(null);
      return;
    }

    const net = rent - expenses; // Net annual income
    const roiValue = (net / price) * 100;

    setNetIncome(Math.round(net));
    setRoi(Math.round(roiValue * 100) / 100); // 2 decimals
  };

  return (
    <section className="pp-page pp-emi">
      <div className="pp-page-inner pp-emi-layout">
        {/* Left copy */}
        <div className="pp-emi-intro">
          <p className="pp-blogs-kicker">Tools</p>
          <h1 className="pp-emi-title">Rental ROI Calculator</h1>
          <p className="pp-emi-subtitle">
            Estimate yearly return on a rental property using total investment,
            rent, and expenses.
          </p>
          <ul className="pp-emi-bullets">
            <li>Enter full purchase cost including registration and extras.</li>
            <li>Add annual rent and yearly expenses.</li>
            <li>Instantly see net income and ROI percentage.</li>
          </ul>
        </div>

        {/* Right card */}
        <div className="pp-emi-card">
          <form onSubmit={handleCalculate} className="pp-form">
            <div className="pp-form-group">
              <label>Total investment (₹)</label>
              <input
                type="number"
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(e.target.value)}
                min="1"
              />
              <small className="pp-field-hint">
                Purchase price + registration + brokerage + initial renovation.
              </small>
            </div>

            <div className="pp-form-group">
              <label>Annual rental income (₹)</label>
              <input
                type="number"
                value={annualRent}
                onChange={(e) => setAnnualRent(e.target.value)}
                min="0"
              />
              <small className="pp-field-hint">
                Monthly rent × 12 (include parking, maintenance collected, etc.).
              </small>
            </div>

            <div className="pp-form-group">
              <label>Annual expenses (₹)</label>
              <input
                type="number"
                value={annualExpenses}
                onChange={(e) => setAnnualExpenses(e.target.value)}
                min="0"
              />
              <small className="pp-field-hint">
                Maintenance, property tax, insurance, management fees, vacancy.
              </small>
            </div>

            <button
              type="submit"
              className="pp-hero-cta pp-hero-cta--primary pp-emi-submit"
            >
              Calculate ROI
            </button>
          </form>

          {roi !== null && (
            <div className="pp-emi-result">
              <div className="pp-emi-result-row">
                <span>Net annual income</span>
                <strong>₹{netIncome.toLocaleString('en-IN')}</strong>
              </div>
              <div className="pp-emi-result-row">
                <span>ROI (per year)</span>
                <span>{roi}%</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default RoiCalculatorPage;