const scoreLead = (lead) => {
  let score = 0;
  if (lead.Name) score += 10;
  if (lead.Email) score += 10;
  if (lead.Phone) score += 10;
  return score;
};

const isHighPriority = (lead) => {
  return lead.Name && lead.Email && lead.Phone;
};

module.exports = { scoreLead, isHighPriority };
