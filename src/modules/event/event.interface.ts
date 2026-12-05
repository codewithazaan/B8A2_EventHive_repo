export interface CreateEventType {
    title: string;
    description: string;
    category: string;
    date: string;
    location: string;
    total_seats: number;
    price: number;
}

export interface EventInsertType extends CreateEventType {
    available_seats: number;
    organizer_id: number;
}

// export type AvailableSeatType = {
//         available_seats: number | undefined
// }

