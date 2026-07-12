export const BASE_LABOR = {};
export const LABOR_HISTORY = [];
export const setLaborRoles = () => {};
export const setLaborHistory = () => {};

export const rateForRoleOnDate = () => 0;
export const rateForQuoteRow = () => 0;

export const getPerDiem = () => 0;
export const getHotelRate = () => 0;
export const getEquipCostBlendedRatio = () => 0;

export const PER_DIEM_DEFAULT = 0;
export const HOTEL_DEFAULT = 0;
export const EQUIP_COST_BLENDED_DEFAULT = 0;

export const equipCostBasis = () => 0;

export const fmt = { currency: (val) => `$${val}`, number: (val) => val };
export const uid = () => Math.random().toString(36).substring(7);
export const nextQN = () => 'Q-001';
export const nextRN = () => 'R-001';
export const today = () => new Date().toISOString().split('T')[0];
export const safeDate = (d) => d;
export const safeDays = (d) => d;

export const defLaborRows = [];
export const blankQuote = () => ({});
export const intakeToQuote = () => ({});

export const quoteNetTotal = () => 0;
export const quoteRevenueInPeriod = () => 0;

export const calcQuote = () => ({});
