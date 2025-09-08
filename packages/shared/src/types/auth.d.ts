export interface AuthUser {
    id: string;
    email: string;
    name: string;
    isPremium: boolean;
}
export interface LoginDto {
    email: string;
    password: string;
}
export interface RegisterDto {
    email: string;
    name: string;
    password: string;
}
export interface AuthResponse {
    user: AuthUser;
    accessToken: string;
    refreshToken?: string;
}
export interface JwtPayload {
    sub: string;
    email: string;
    isPremium: boolean;
    iat?: number;
    exp?: number;
}
