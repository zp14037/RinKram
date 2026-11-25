const B = (i, displayName, city, products, r, v = true) => ({ id: `b${i}`, slug: displayName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, ""), displayName, city, products, ratingPlaceholder: r, verifiedSample: v });

// Illustrative sample profiles. Ratings are placeholders, not reviews.
export const brokers = [
  B(1, "Sample Meridian Loans DSA", "Mumbai", ["personal", "home", "lap"], 4.4),
  B(2, "Sample Kalpavriksh Advisors", "Pune", ["home", "lap", "business"], 4.2),
  B(3, "Sample Northstar Credit Desk", "Delhi", ["personal", "business"], 4.1),
  B(4, "Sample Lakeview Finserve", "Bengaluru", ["personal", "education"], 4.5),
  B(5, "Sample Harbor MSME Partners", "Chennai", ["business", "lap"], 4.0),
  B(6, "Sample Marwar Home Finance Desk", "Jaipur", ["home", "lap"], 4.3),
  B(7, "Sample Sutlej Loan Studio", "Chandigarh", ["personal", "vehicle"], 3.9, false),
  B(8, "Sample Deccan Credit Circle", "Hyderabad", ["personal", "home", "gold"], 4.4),
  B(9, "Sample Konkan Gold & Credit", "Kochi", ["gold", "personal"], 4.2),
  B(10, "Sample Ganga Advisory", "Kolkata", ["home", "education"], 4.1),
  B(11, "Sample Narmada Loans", "Ahmedabad", ["business", "vehicle", "lap"], 4.3),
  B(12, "Sample Vindhya Finserve", "Indore", ["personal", "business"], 3.8, false),
  B(13, "Sample Nilgiri Credit Partners", "Coimbatore", ["business", "vehicle"], 4.2),
  B(14, "Sample Awadh Loan Desk", "Lucknow", ["personal", "home"], 4.0),
];
