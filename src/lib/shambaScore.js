// This is the "unique" part of Shamba Weather: it doesn't just show two
// API responses side by side, it reads across both and produces one set of
// prioritized, plain-language actions for the farm.

function avgPrecipProbability(forecast) {
  const values = forecast.map((d) => d.precipProbability).filter((v) => typeof v === 'number');
  if (!values.length) return null;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

export function buildAdvisory({ weather, tree }) {
  const notices = [];
  let score = 70; // neutral baseline out of 100

  const rainRisk = weather ? avgPrecipProbability(weather.forecast) : null;
  const healthy = tree?.tree_health?.healthy ?? null;
  const needsCare = tree?.tree_health?.needs_care ?? null;
  const needsReplacement = tree?.tree_health?.needs_replacement ?? null;
  const totalTrees = tree?.total_tree_count ?? null;
  const canopyPct = tree?.canopy_coverage_pct ?? null;

  const careRatio =
    totalTrees && (needsCare != null || needsReplacement != null)
      ? ((needsCare || 0) + (needsReplacement || 0)) / totalTrees
      : null;

  // Canopy health drives the base score.
  if (careRatio != null) {
    score = Math.round(100 - careRatio * 100);
  }

  // Rain forecast interacts with tree condition, not just the raw number.
  if (rainRisk != null) {
    if (rainRisk >= 60 && careRatio != null && careRatio > 0.2) {
      notices.push({
        level: 'warning',
        text: `Heavy rain is likely this week and ${Math.round(careRatio * 100)}% of scanned trees already need care — waterlogging could stress them further. Check drainage before the rain peaks.`,
      });
      score -= 10;
    } else if (rainRisk >= 60) {
      notices.push({
        level: 'info',
        text: 'Rain is likely this week. Good window to hold off on any fertilizer application until after it clears.',
      });
    } else if (rainRisk <= 20 && canopyPct != null && canopyPct < 40) {
      notices.push({
        level: 'warning',
        text: `Dry spell expected and canopy coverage is only ${canopyPct}% — young or exposed trees may need supplemental watering.`,
      });
      score -= 5;
    } else if (rainRisk <= 20) {
      notices.push({
        level: 'info',
        text: 'Dry conditions expected this week — a fine window for pruning or replanting work.',
      });
    }
  }

  if (needsReplacement) {
    notices.push({
      level: needsReplacement > 3 ? 'warning' : 'info',
      text: `${needsReplacement} tree${needsReplacement === 1 ? '' : 's'} flagged for replacement in the last scan.`,
    });
  }

  if (canopyPct != null && canopyPct >= 55) {
    notices.push({
      level: 'good',
      text: `Canopy coverage is strong at ${canopyPct}%. Current spacing looks healthy — no action needed there.`,
    });
  }

  if (!weather && !tree) {
    notices.push({
      level: 'info',
      text: 'Add a location and a farm photo to generate an advisory.',
    });
  } else if (!weather) {
    notices.push({ level: 'info', text: 'Add a location to factor weather risk into this score.' });
  } else if (!tree) {
    notices.push({ level: 'info', text: 'Upload a farm photo to factor canopy health into this score.' });
  }

  score = Math.max(0, Math.min(100, score));

  return { score, notices };
}
