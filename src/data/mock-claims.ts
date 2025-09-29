
export type Claim = {
  claimId: string;
  status: 'Approved' | 'Pending' | 'Rejected';
  lastUpdated: string;
};

export const mockClaims: Claim[] = [
  { claimId: 'IFR-MP-001', status: 'Approved', lastUpdated: '2023-03-15' },
  { claimId: 'CFR-OD-002', status: 'Pending', lastUpdated: '2023-04-01' },
  { claimId: 'IFR-TS-003', status: 'Rejected', lastUpdated: '2023-02-20' },
  { claimId: 'CFR-TR-004', status: 'Pending', lastUpdated: '2023-04-05' },
];
