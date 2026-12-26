export type Role = 'super_admin' | 'admin' | 'counsellor' | 'faculty' | 'accountant' | 'student';

export type Status =
  | 'draft'
  | 'active'
  | 'inactive'
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'completed'
  | 'closed';

export type EntityId = string | number;

export type BaseEntity = {
  id: EntityId;
  createdAt?: string;
  updatedAt?: string;
};
