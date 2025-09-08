export interface Task {
    id: string;
    title: string;
    description?: string;
    completed: boolean;
    priority: TaskPriority;
    dueDate?: Date;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
}
export declare enum TaskPriority {
    LOW = "LOW",
    MEDIUM = "MEDIUM",
    HIGH = "HIGH",
    URGENT = "URGENT"
}
export interface CreateTaskDto {
    title: string;
    description?: string;
    priority?: TaskPriority;
    dueDate?: Date;
}
export interface UpdateTaskDto {
    title?: string;
    description?: string;
    completed?: boolean;
    priority?: TaskPriority;
    dueDate?: Date;
}
export interface TaskFilters {
    completed?: boolean;
    priority?: TaskPriority;
    dueDate?: {
        from?: Date;
        to?: Date;
    };
}
