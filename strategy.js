// Volatility-target sizing with a drawdown brake.
// Differentiated mechanism for the Sharpe-ratio climb desk round:
// scale exposure inversely to recent realized volatility, and halve
// it again when the equity curve is in a >8% drawdown. Pure JS.
function positionSize(returns, equity, peak, targetVol = 0.01) {
  if (!returns.length || peak <= 0) return 0;
  const mean = returns.reduce((a, b) => a + b, 0) / returns.length;
  const variance = returns.reduce((a, b) => a + (b - mean) ** 2, 0) / returns.length;
  const vol = Math.sqrt(variance) || targetVol;
  let size = Math.min(1, targetVol / vol);
  const drawdown = 1 - equity / peak;
  if (drawdown > 0.08) size *= 0.5;
  if (drawdown > 0.16) size *= 0.5;
  return Math.max(0, Math.min(1, size));
}
module.exports = { positionSize };
