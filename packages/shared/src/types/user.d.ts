export interface User {
    id: string;
    email: string;
    name: string;
    password: string;
    isPremium: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export interface CreateUserDto {
    email: string;
    name: string;
    password: string;
}
export interface UpdateUserDto {
    name?: string;
    email?: string;
    isPremium?: boolean;
    password?: string;
}
export interface UserProfile {
    id: string;
    email: string;
    name: string;
    isPremium: boolean;
    taskCount: number;
    completedTaskCount: number;
}
