export interface AuthUser {
  id: number;
  name: string | null;
  email: string;
  image: string | null;
}

export interface ApiError {
  statusCode: number;
  error: string;
  message: string | object;
  path: string;
  timestamp: string;
}
