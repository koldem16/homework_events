export class CreateUserDTO {
    fullname: string
    age: number
    email:string

    constructor(fullname: string, age: number, email: string){
        this.fullname = fullname
        this.age = age
        this.email = email
    }
}

export class UpdateUserDTO {
    fullname: string
    age: number
    email: string

    constructor(fullname: string, age:number, email:string){
        this.fullname = fullname
        this.age = age
        this.email = email
    }
}