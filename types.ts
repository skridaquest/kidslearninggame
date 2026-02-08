
export enum GameState {
    MENU,
    NUMBER_GUESS,
    COUNTING_QUEST,
    EASY_MATH,
    ADVANCE_MATH,
    FINISHED,
}

export enum NumberGuessType {
    BEFORE,
    AFTER,
    BETWEEN,
}

export interface NumberGuessQuestion {
    type: NumberGuessType;
    number: number;
    number2?: number; // for between questions
    options: number[];
    answer: number;
}
