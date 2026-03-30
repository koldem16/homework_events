import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { EventsService } from "./events.service";
import { CreateEventDTO, UpdateEventDTO } from "./events.dto";

@Controller("events")
export class EventsController {
    constructor(private readonly eventsService: EventsService) { }

    @Get()
    getAll() {
        return this.eventsService.getAll();
    }

    @Get(":id")
    getById(@Param("id") id: string) {
        return this.eventsService.getById(Number(id));
    }

    @Post()
    create(@Body() dto: CreateEventDTO) {
        return this.eventsService.create(dto);
    }

    @Put(":id")
    update(@Param("id") id: string, @Body() dto: UpdateEventDTO) {
        return this.eventsService.update(Number(id), dto);
    }

    @Delete(":id")
    delete(@Param("id") id: string) {
        return this.eventsService.delete(Number(id));
    }
}