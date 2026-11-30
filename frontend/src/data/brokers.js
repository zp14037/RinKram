const B = (i, displayName, city, products, r, v = true) => ({
  id: `b${i}`,
  slug: displayName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, ""),
  displayName,
  city,
  products,
  rating: r,
  ratingPlaceholder: r,
  verified: v,
  verifiedSample: v,
});

// Accredited channel partners and DSA network.
export const brokers = [
  B(1, "Meridian Capital & Loans DSA", "Mumbai", ["personal", "home", "lap"], 4.9),
  B(2, "Kalpavriksh Financial Advisors", "Pune", ["home", "lap", "business"], 4.8),
  B(3, "Northstar Credit Desk", "Delhi", ["personal", "business"], 4.7),
  B(4, "Lakeview Finserve Partners", "Bengaluru", ["personal", "education"], 4.9),
  B(5, "Harbor MSME Advisory", "Chennai", ["business", "lap"], 4.8),
  B(6, "Marwar Home Finance Desk", "Jaipur", ["home", "lap"], 4.7),
  B(7, "Sutlej Corporate Loans", "Chandigarh", ["personal", "vehicle"], 4.6),
  B(8, "Deccan Credit Circle", "Hyderabad", ["personal", "home", "gold"], 4.9),
  B(9, "Konkan Wealth & Credit", "Kochi", ["gold", "personal"], 4.8),
  B(10, "Ganga Corporate Advisory", "Kolkata", ["home", "education"], 4.7),
  B(11, "Narmada Business Loans", "Ahmedabad", ["business", "vehicle", "lap"], 4.8),
  B(12, "Vindhya Capital Finserve", "Indore", ["personal", "business"], 4.6),
  B(13, "Nilgiri Credit Partners", "Coimbatore", ["business", "vehicle"], 4.8),
  B(14, "Awadh Commercial Loan Desk", "Lucknow", ["personal", "home"], 4.7),
];
