/**
 * User model for the task management system.
 * Represents team members who can be assigned tasks.
 */
export interface User {
  id: string;
  name: string;
  avatar: string;
  email: string;
  role: string;
}

/** Mock users data for the application */
export const MOCK_USERS: User[] = [
  {
    id: 'user-001',
    name: 'John Doe',
    avatar: 'JD',
    email: 'john.doe@company.com',
    role: 'Senior Developer',
  },
  {
    id: 'user-002',
    name: 'Sarah Smith',
    avatar: 'SS',
    email: 'sarah.smith@company.com',
    role: 'Product Manager',
  },
  {
    id: 'user-003',
    name: 'Mike Johnson',
    avatar: 'MJ',
    email: 'mike.johnson@company.com',
    role: 'Backend Developer',
  },
  {
    id: 'user-004',
    name: 'Emily Davis',
    avatar: 'ED',
    email: 'emily.davis@company.com',
    role: 'UX Designer',
  },
];
