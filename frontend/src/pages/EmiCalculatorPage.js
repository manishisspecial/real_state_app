import React, { useState } from 'react';

const EmiCalculatorPage = () => {
  const [amount, setAmount] = useState(5000000);   // 50L
  const [rate, setRate] = useState(8.5);          // annual %
  const [years, setYears] = useState(20);
  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);
  const [totalAmount, setTotalAmount] = useState(null);

  const handleCalculate = (e) => {
    e.preventDefault();

    const principal = Number(amount);
    const annualRate = Number(rate);
    const tenureYears = Number(years);

    if (!principal || !annualRate || !tenureYears) {
      setEmi(null);
      setTotalInterest(null);
      setTotalAmount(null);
      return;
    }

    const r = annualRate / 12 / 100;               // monthly rate
    const n = tenureYears * 12;                   // months
    const emiValue =
      (principal * r * Math.pow(1 + r, n)) /
      (Math.pow(1 + r, n) - 1);                    // standard EMI formula [web:384][web:387]

    const total = emiValue * n;
    const interest = total - principal;

    setEmi(Math.round(emiValue));
    setTotalAmount(Math.round(total));
    setTotalInterest(Math.round(interest));
  };

  return (
    <section className="pp-page pp-emi">
      <div className="pp-page-inner pp-emi-layout">
        {/* Left: explainer */}
        <div className="pp-emi-intro">
          <p className="pp-blogs-kicker">Tools</p>
          <h1 className="pp-emi-title">Home Loan EMI Calculator</h1>
          <p className="pp-emi-subtitle">
            Estimate your monthly EMI for home loans and plan your purchase
            confidently before you shortlist properties.
          </p>
          <ul className="pp-emi-bullets">
            <li>Supports any loan amount, interest rate, and tenure.</li>
            <li>Shows total interest outgo and overall payment.</li>
            <li>Use it while browsing listings to check affordability.</li>
          </ul>
        </div>

        {/* Right: card */}
        <div className="pp-emi-card">
          <form onSubmit={handleCalculate} className="pp-form">
            <div className="pp-form-group">
              <label>Loan amount (₹)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="1"
              />
            </div>

            <div className="pp-form-row">
              <div className="pp-form-group">
                <label>Interest rate (% p.a.)</label>
                <input
                  type="number"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                  min="1"
                  max="20"
                  step="0.1"
                />
              </div>

              <div className="pp-form-group">
                <label>Tenure (years)</label>
                <input
                  type="number"
                  value={years}
                  onChange={(e) => setYears(e.target.value)}
                  min="1"
                  max="40"
                />
              </div>
            </div>

            <button
              type="submit"
              className="pp-hero-cta pp-hero-cta--primary pp-emi-submit"
            >
              Calculate EMI
            </button>
          </form>

          {emi && (
            <div className="pp-emi-result">
              <div className="pp-emi-result-row">
                <span>Monthly EMI</span>
                <strong>₹{emi.toLocaleString('en-IN')}</strong>
              </div>
              <div className="pp-emi-result-row">
                <span>Total interest</span>
                <span>₹{totalInterest.toLocaleString('en-IN')}</span>
              </div>
              <div className="pp-emi-result-row">
                <span>Total payment (principal + interest)</span>
                <span>₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default EmiCalculatorPage;