export interface Usuario {
  id: number;
  username: string;
  password: string;
  role: string;
  activo?: boolean;
}
