export const generateReferralCode = (name: string) => {
  const clean = name.replace(/[^a-zA-Z]/g, '').toUpperCase().slice(0, 5) || 'STU';
  const suffix = Math.floor(100 + Math.random() * 900);
  return `${clean}${suffix}`;
};