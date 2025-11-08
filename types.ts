export type TagQuality = 'GOOD' | 'BAD' | 'UNCERTAIN';

export interface TagValue {
  name: string;
  value: number | string | boolean;
  ts: string;
  quality: TagQuality;
}

export interface Alarm {
  id: string;
  tag: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  message: string;
  active: boolean;
  ts: string;
}

export interface TrendPoint {
  ts: number;
  value: number;
}

export type Role = 'viewer' | 'operator' | 'admin';

export interface User {
  id: string;
  name: string;
  roles: Role[];
}
