class AppError extends Error {
    public readonly statusCode:number

    constructor(public message:string,status:number = 500) {
        super(message)
        this.statusCode = status
    }
}
export default AppError