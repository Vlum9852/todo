export interface ITask {
    id: number;
    title: string;
    completed: boolean;
    subTasks: ISubTask[];
}

export interface ISubTask {
    id: number;
    title: string;
    completed: boolean;
}


