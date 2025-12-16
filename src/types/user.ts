export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
  };
}

export interface UserCardProps {
  name: string;
  role: string;
  status: 'active' | 'inactive';
  avatarUrl: string;
  layout?: 'compact' | 'full';
}