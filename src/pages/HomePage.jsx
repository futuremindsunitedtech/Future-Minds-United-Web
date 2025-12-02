import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Code, Users, Heart, ArrowRight, TrendingUp, Globe, Award, X } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'
import SectionHeader from '../components/SectionHeader'
import AnimatedCounter from '../components/AnimatedCounter'
import EventCard from '../components/EventCard'
import ProjectCard from '../components/ProjectCard'

const HomePage = () => {
    const [showBanner, setShowBanner] = useState(true)

    const features = [
        {
            icon: BookOpen,
            title: 'Learn',
            description: 'Access curated resources, tutorials, and learning paths to master cutting-edge technologies.',
            color: 'from-blue-500 to-blue-600'
        },
        {
            icon: Code,
            title: 'Build',
            description: 'Contribute to real-world open-source projects and build your portfolio with meaningful work.',
            color: 'from-green-500 to-green-600'
        },
        {
            icon: Users,
            title: 'Collaborate',
            description: 'Join Special Interest Groups, connect with peers globally, and work on exciting team projects.',
            color: 'from-purple-500 to-purple-600'
        },
        {
            icon: Heart,
            title: 'Impact',
            description: 'Create social change through technology by working on projects that make a real difference.',
            color: 'from-red-500 to-red-600'
        },
    ]

    const stats = [
        { value: 500, suffix: '+', label: 'Active Members', icon: Users },
        { value: 12, suffix: '+', label: 'Countries', icon: Globe },
        { value: 20, suffix: '+', label: 'Active Projects', icon: Code },
        { value: 50, suffix: '+', label: 'Events Hosted', icon: Award },
    ]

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
    ]

    const featuredProjects = [
        {
            title: 'EduConnect',
            description: 'A platform connecting students with mentors and educational resources in underserved communities.',
            techStack: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
            status: 'Active',
            github: 'https://github.com',
        },
        {
            title: 'HealthTrack AI',
            description: 'AI-powered health monitoring system for early disease detection and preventive care.',
            techStack: ['Python', 'TensorFlow', 'Flask', 'React'],
            status: 'Active',
            github: 'https://github.com',
            demo: 'https://demo.com',
        },
    ]

    return (
        <div>
            {/* Welcome Banner */}
            {showBanner && (
                <div className="bg-gradient-to-r from-secondary-500 to-secondary-400 text-primary-900 px-4 py-3 relative animate-slide-down z-50">
                    <div className="container-custom flex items-center justify-center">
                        <p className="font-bold text-center mr-8">
                            🎉 Welcome to Future Minds United! We are live!
                        </p>
                        <button
                            onClick={() => setShowBanner(false)}
                            className="absolute right-4 p-1 hover:bg-black/10 rounded-full transition-colors"
                            aria-label="Close banner"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            )}

            {/* Hero Section */}
            <section className="relative bg-gradient-hero text-white overflow-hidden">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-secondary-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
                </div>

                <div className="relative container-custom py-20 md:py-32">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full mb-8 animate-fade-in">
                            <TrendingUp className="w-5 h-5 text-yellow-300" />
                            <span className="font-medium">Join 500+ Tech Enthusiasts Worldwide</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6 animate-slide-up">
                            Empowering Young Tech Minds Worldwide
                        </h1>

                        <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto animate-slide-up">
                            Join a global community of students passionate about technology, innovation, and creating meaningful social impact.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in">
                            <Link to="/join">
                                <Button variant="accent" size="lg" className="shadow-2xl">
                                    Join the Movement
                                    <ArrowRight className="w-5 h-5" />
                                </Button>
                            </Link>
                            <Link to="/about">
                                <Button variant="outline" size="lg" className="bg-white/10 border-white text-white hover:bg-white hover:text-primary-600">
                                    Learn More
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Intro */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
                            <span className="font-bold gradient-text">Future Minds United</span> is a vibrant global community where
                            students learn cutting-edge technologies, collaborate on open-source projects, and leverage tech for social good.
                            Together, we're building the future, one innovation at a time.
                        </p>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section-padding bg-gray-50">
                <div className="container-custom">
                    <SectionHeader
                        title="What We Offer"
                        subtitle="Discover the opportunities waiting for you in our community"
                    />

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <Card key={index} className="text-center">
                                <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center`}>
                                    <feature.icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-xl font-bold font-heading mb-3">{feature.title}</h3>
                                <p className="text-gray-600">{feature.description}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="section-padding bg-gradient-primary text-white">
                <div className="container-custom">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <stat.icon className="w-12 h-12 mx-auto mb-4 opacity-80" />
                                <div className="text-5xl md:text-6xl font-bold mb-2">
                                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                                </div>
                                <p className="text-lg text-white/80">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Upcoming Events */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <SectionHeader
                        title="Upcoming Events"
                        subtitle="Join our workshops, hackathons, and community meetups"
                    />

                    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-8">
                        {upcomingEvents.map((event, index) => (
                            <EventCard key={index} event={event} />
                        ))}
                    </div>

                    <div className="text-center">
                        <Link to="/events">
                            <Button variant="primary">
                                View All Events
                                <ArrowRight className="w-5 h-5" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Projects */}
            <section className="section-padding bg-gray-50">
                <div className="container-custom">
                    <SectionHeader
                        title="Featured Projects"
                        subtitle="Explore the innovative projects our community is building"
                    />

                    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-8">
                        {featuredProjects.map((project, index) => (
                            <ProjectCard key={index} project={project} />
                        ))}
                    </div>

                    <div className="text-center">
                        <Link to="/projects">
                            <Button variant="secondary">
                                Explore All Projects
                                <ArrowRight className="w-5 h-5" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding bg-gradient-hero text-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">
                            Ready to Make an Impact?
                        </h2>
                        <p className="text-xl text-white/90 mb-10">
                            Join thousands of students worldwide who are learning, building, and creating change through technology.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/join">
                                <Button variant="accent" size="lg" className="shadow-2xl">
                                    Join Community
                                    <Users className="w-5 h-5" />
                                </Button>
                            </Link>
                            <Link to="/join#volunteer">
                                <Button variant="outline" size="lg" className="bg-white/10 border-white text-white hover:bg-white hover:text-primary-600">
                                    Become a Volunteer
                                    <Heart className="w-5 h-5" />
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default HomePage
