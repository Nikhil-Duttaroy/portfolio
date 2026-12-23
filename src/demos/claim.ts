// Core: plain rules, with no framework and no screen.
// Nothing here changes when the interface does.
export const LIMIT = 5000;

export interface Claim {
  amount: number;
  receipt: boolean;
}

export function checkClaim(claim: Claim) {
  if (!claim.receipt) return "Add a receipt";
  if (claim.amount > LIMIT) return "Needs a manager";
  return "Approved";
}
