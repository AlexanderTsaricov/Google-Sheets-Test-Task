export class DBException extends Error {
    public code?: number;

    constructor(message: string, code?: number) {
        super(message);
        this.name = 'DBException';
        this.code = code;
        Object.setPrototypeOf(this, DBException.prototype);
    }
}