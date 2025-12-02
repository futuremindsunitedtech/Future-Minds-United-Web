import React from 'react'
import { Calendar } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import EventCard from '../components/EventCard'
import Button from '../components/Button'

const EventsPage = () => {
    const upcomingEvents = [
        {
            title: 'Web Development Workshop',
            description: 'Learn modern web development with React and Tailwind CSS. Build a complete project from scratch.',
            date: 'December 15, 2025',
            type: 'Workshop',
            location: 'Online (Zoom)',
            upcoming: true,
        },
        {
            title: 'AI/ML Hackathon 2025',
            description: 'Build innovative AI solutions for real-world problems. Prizes worth $5000 and mentorship opportunities.',
            date: 'January 10-12, 2026',
            type: 'Hackathon',
            location: 'Hybrid',
            participants: '200+',
            upcoming: true,
        },
        {
            title: 'Cybersecurity CTF Challenge',
            description: 'Test your security skills in our Capture The Flag competition. Learn ethical hacking techniques.',
            date: 'January 20, 2026',
            type: 'Competition',
            location: 'Online',
            upcoming: true,
        },
    ]

    const pastEvents = [
        {
            title: 'Community Launch Event',
            description: 'Official launch of Future Minds United with 500+ founding members.',
            date: 'December 1, 2025',
            type: 'Meetup',
            location: 'Online',
            participants: '500+',
            upcoming: false,
        },
        {
            title: 'Python for Beginners Workshop',
            description: 'Introduction to Python programming for complete beginners.',
            date: 'November 15, 2025',
            type: 'Workshop',
            location: 'Online',
            participants: '150+',
            upcoming: false,
        },
    ]

    return (
        <div>
            {/* Hero */}
            <section className="section-padding bg-gradient-hero text-white">
                <div className="container-custom text-center">
                    <Calendar className="w-16 h-16 mx-auto mb-6 opacity-90" />
                    <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">Events</h1>
                    <p className="text-xl text-white/90 max-w-3xl mx-auto">
                        Join our workshops, hackathons, and community meetups. Learn, compete, and connect with peers worldwide.
                    </p>
                </div>
            </section>

            {/* Upcoming Events */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <SectionHeader
                        title="Upcoming Events"
                        subtitle="Register now and don't miss out"
                    />

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {upcomingEvents.map((event, index) => (
                            <EventCard key={index} event={event} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Past Events */}
            <section className="section-padding bg-gray-50">
                <div className="container-custom">
                    <SectionHeader
                        title="Past Events"
                        subtitle="See what we've accomplished together"
                    />

                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {pastEvents.map((event, index) => (
                            <EventCard key={index} event={event} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-gradient-primary text-white">
                <div className="container-custom text-center">
                    <h2 className="text-4xl font-bold font-heading mb-6">Want to Host an Event?</h2>
                    <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                        Have an idea for a workshop or meetup? We support community-led events!
                    </p>
                    <Button variant="accent" size="lg">
                        Propose an Event
                    </Button>
                </div>
            </section>
        </div>
    )
}

export default EventsPage
