/**
 * Trust Score System for HelpHub
 * Logic for reputation and badges
 */

export const SCORE_EVENTS = {
  HELP_OFFERED: 10,    // clicked "I can help"
  REQUEST_SOLVED: 5,   // request marked as solved
  INACTIVITY: -2,      // no activity in 7+ days (computed logic)
};

export function calculateTrustScore(events = []) {
  let score = 50; // default starting score
  events.forEach(event => {
    score += (SCORE_EVENTS[event] || 0);
  });
  return Math.min(100, Math.max(0, score));
}

export function assignBadges(trustScore, contributions) {
  const badges = [];

  // Score based badges
  if (trustScore >= 90) badges.push("Top Mentor");
  else if (trustScore >= 75) badges.push("Code Rescuer");
  else if (trustScore >= 50) badges.push("Fast Responder");
  
  // Contribution based badges
  if (contributions >= 20) badges.push("Bug Hunter");
  else if (contributions >= 10) badges.push("Helper");
  else if (contributions > 0) badges.push("Community Voice");

  return badges;
}

/**
 * Gets the color for the trust score progress bar
 * @param {number} score 
 * @returns {string} Tailwind gradient class
 */
export function getTrustColorClass(score) {
  if (score >= 80) return "bg-gradient-to-r from-green-500 to-teal-500";
  if (score >= 50) return "bg-gradient-to-r from-yellow-500 to-green-500";
  return "bg-gradient-to-r from-red-500 to-yellow-500";
}
