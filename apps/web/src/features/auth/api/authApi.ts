import type { LoginInput, RegisterInput, User } from '@payless/shared';
import { http } from '@/lib/http';

export interface AuthResponse {
  user: User;
  accessToken: string;
}

interface HardcodedAccount {
  email: string;
  password: string;
  user: User;
  accessToken: string;
}

const ISO_NOW = () => new Date().toISOString();

const HARDCODED_ACCOUNTS: HardcodedAccount[] = [
  {
    email: 'admin@payless.ar',
    password: 'admin1234',
    accessToken: 'mock-admin-token',
    user: {
      id: '00000000-0000-0000-0000-000000000001',
      email: 'admin@payless.ar',
      fullName: 'Alexis (Admin)',
      dni: '38123456',
      phone: '+5491111111111',
      role: 'admin',
      createdAt: '2026-01-01T10:00:00.000Z',
      updatedAt: ISO_NOW(),
    },
  },
  {
    email: 'user@payless.ar',
    password: 'user1234',
    accessToken: 'mock-user-token',
    user: {
      id: '00000000-0000-0000-0000-000000000002',
      email: 'user@payless.ar',
      fullName: 'Camila Sosa',
      dni: '42789012',
      phone: '+5491155556666',
      role: 'customer',
      createdAt: '2026-03-15T10:00:00.000Z',
      updatedAt: ISO_NOW(),
    },
  },
];

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function tryHardcoded(email: string, password: string): AuthResponse | null {
  const match = HARDCODED_ACCOUNTS.find(
    (acc) => acc.email.toLowerCase() === email.toLowerCase() && acc.password === password,
  );
  if (!match) return null;
  return { user: match.user, accessToken: match.accessToken };
}

export const authApi = {
  login: async (input: LoginInput): Promise<AuthResponse> => {
    await wait(450);
    const hardcoded = tryHardcoded(input.email, input.password);
    if (hardcoded) return hardcoded;

    try {
      const { data } = await http.post<AuthResponse>('/auth/login', input);
      return data;
    } catch {
      throw new Error('Email o contraseña inválidos');
    }
  },
  register: async (input: RegisterInput): Promise<AuthResponse> => {
    await wait(600);
    const hardcoded = tryHardcoded(input.email, input.password);
    if (hardcoded) return hardcoded;

    const fakeUser: User = {
      id: crypto.randomUUID(),
      email: input.email,
      fullName: input.fullName,
      dni: input.dni,
      phone: input.phone,
      role: 'customer',
      createdAt: ISO_NOW(),
      updatedAt: ISO_NOW(),
    };
    return { user: fakeUser, accessToken: `mock-token-${fakeUser.id}` };
  },
  logout: async (): Promise<void> => {
    await wait(150);
  },
  me: async (): Promise<User> => {
    const { data } = await http.get<User>('/auth/me');
    return data;
  },
};

export const DEMO_CREDENTIALS = [
  { role: 'Admin', email: 'admin@payless.ar', password: 'admin1234' },
  { role: 'Cliente', email: 'user@payless.ar', password: 'user1234' },
] as const;
