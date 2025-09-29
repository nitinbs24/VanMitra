
export type Claim = {
  claimId: string;
  status: 'Approved' | 'Pending' | 'Rejected';
  lastUpdated: string;
};

export const mockClaims: Claim[] = [
  { claimId: 'IFR-MP-001', status: 'Approved', lastUpdated: '15-03-2025' },
  { claimId: 'CFR-OD-002', status: 'Pending', lastUpdated: '01-04-2025' },
  { claimId: 'IFR-TS-003', status: 'Rejected', lastUpdated: '20-02-2025' },
  { claimId: 'CFR-TR-004', status: 'Pending', lastUpdated: '05-04-2025' },
];
