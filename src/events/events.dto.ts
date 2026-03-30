export class CreateEventDTO {
    title: string;
    date: string;
    organization: string;
    location: string;
    description?: string;
}

export class UpdateEventDTO {
    title?: string;
    date?: string;
    organization?: string;
    location?: string;
    description?: string;
}