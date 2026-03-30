import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "./user.entity";
import { CreateUserDTO, UpdateUserDTO } from "./user.dto";
import { endWith } from "rxjs";

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly usersRepository: Repository<User>
    ){}

    getAllUsers(){
        return this.usersRepository.find({})
    }


    getUserById(id: string) {
        return this.usersRepository.findOneBy({ id })
    }

    page: 1
    limit: 10

    getUserPagination(page: number, limit: number){
        return this.usersRepository.findAndCount({
            skip: (page - 1) * limit,
            take: limit
        })
    }

    createUser(userData: CreateUserDTO){
        const user = this.usersRepository.create(userData)

        const errorObj = {
            message: "",
            data: {}
        }

        if (user.email.endsWith("@gmail.com")) {
            console.error("Невалидный адрес почты")

            errorObj.message = "Невалидный адрес почты"
            errorObj.data = user
            return errorObj
        }

        if (user.age < 0) {
            console.error("Возраст не может быть меньше 0")
            errorObj.message = "Возраст не может быть меньше 0"
            errorObj.data = user
            return errorObj
        }

        return this.usersRepository.save(user)
    }

    updateUser(id: string, data: Partial<UpdateUserDTO> ) {
        return this.usersRepository.update(id, data)
    }

    deleteUser(id: string){
        return this.usersRepository.delete({id})
    }
}