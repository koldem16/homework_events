import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Event } from "./events.entity";
import { CreateEventDTO, UpdateEventDTO } from "./events.dto";

@Injectable()
export class EventsService {
    constructor(
        @InjectRepository(Event)
        private readonly eventRepository: Repository<Event>
    ) { }

    getAll() {
        return this.eventRepository.find();
    }

    async getById(id: number) {
        const event = await this.eventRepository.findOne({ where: { id } });
        if (!event) throw new NotFoundException("Event not found");
        return event;
    }

    create(dto: CreateEventDTO) {
        return this.eventRepository.save(dto);
    }

    async update(id: number, dto: UpdateEventDTO) {
        const event = await this.getById(id);
        const updated = Object.assign(event, dto);
        return this.eventRepository.save(updated);
    }

    async delete(id: number) {
        const event = await this.getById(id);
        return this.eventRepository.remove(event);
    }
}