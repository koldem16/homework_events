import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { UsersService } from "./users.service";
import { CreateUserDTO, UpdateUserDTO } from "./user.dto";


@Controller("users")
export class UsersController {
    
    constructor(private readonly usersService: UsersService){}

    @Get()
    getAllUsers(){
        return this.usersService.getAllUsers()
    }

    @Get(":id")
    getUserById(@Param("id") id:string){
        return this.usersService.getUserById(id)
    }

    @Get()
    getUsersPagination(){
        
    }

    @Post()
    createUser(@Body() newUser: CreateUserDTO){
        return this.usersService.createUser(newUser)
    }

    @Put(":id")
    updateUser(@Param("id") id: string, @Body() data: Partial<UpdateUserDTO>){
        return this.usersService.updateUser(id, data)
    }

    @Delete(":id")
    deleteUser(@Param("id") id: string){
        return this.usersService.deleteUser(id)
    }
    // Пагинация

    // Фильтрация

    // Связка с фронтендом
}