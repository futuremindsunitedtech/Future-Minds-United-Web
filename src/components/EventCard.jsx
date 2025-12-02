import React from 'react'
import { Calendar, MapPin, Users } from 'lucide-react'
import Card from './Card'
import Button from './Button'

const EventCard = ({ event }) => {
    return (
        <Card className="h-full flex flex-col">
            <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                    <span className="inline-block px-3 py-1 bg-secondary-100 text-secondary-700 rounded-full text-sm font-medium mb-3">
                        {event.type}
                    </span>
                    <h3 className="text-xl font-bold font-heading mb-2">{event.title}</h3>
                </div>
            </div>

            <p className="text-gray-600 mb-4 flex-grow">{event.description}</p>

            <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span>{event.date}</span>
                </div>
                {event.location && (
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <MapPin className="w-4 h-4" />
                        <span>{event.location}</span>
                    </div>
                )}
                {event.participants && (
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Users className="w-4 h-4" />
                        <span>{event.participants} participants</span>
                    </div>
                )}
            </div>

            <Button variant="primary" size="sm" className="w-full">
                {event.upcoming ? 'Register Now' : 'View Details'}
            </Button>
        </Card>
    )
}

export default EventCard
