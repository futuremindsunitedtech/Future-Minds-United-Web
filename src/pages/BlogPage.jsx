import React from 'react'
import { BookOpen, Calendar, User } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import Card from '../components/Card'
import Button from '../components/Button'

const BlogPage = () => {
    const posts = [
        {
            title: 'Welcome to Future Minds United!',
            excerpt: 'Today marks the beginning of an incredible journey. Learn about our vision and what we aim to achieve together.',
            author: 'Alex Rivera',
            date: 'December 1, 2025',
            category: 'Announcement',
            image: '📢',
        },
        {
            title: 'How to Get Started with Open Source',
            excerpt: 'A beginner-friendly guide to making your first open-source contribution and becoming part of the community.',
            author: 'Priya Sharma',
            date: 'November 28, 2025',
            category: 'Tutorial',
            image: '💻',
        },
        {
            title: 'AI/ML Hackathon Winners Announced',
            excerpt: 'Congratulations to all participants! Check out the winning projects and innovative solutions.',
            author: 'Jordan Lee',
            date: 'November 25, 2025',
            category: 'Event',
            image: '🏆',
        },
        {
            title: 'Member Spotlight: Sarah Chen',
            excerpt: 'Meet Sarah, our AI/ML SIG lead, and learn about her journey in machine learning and community building.',
            author: 'Maya Patel',
            date: 'November 20, 2025',
            category: 'Community',
            image: '⭐',
        },
    ]

    return (
        <div>
            {/* Hero */}
            <section className="section-padding bg-gradient-hero text-white">
                <div className="container-custom text-center">
                    <BookOpen className="w-16 h-16 mx-auto mb-6 opacity-90" />
                    <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">Blog & News</h1>
                    <p className="text-xl text-white/90 max-w-3xl mx-auto">
                        Stay updated with the latest news, tutorials, and stories from our community.
                    </p>
                </div>
            </section>

            {/* Blog Posts */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="grid md:grid-cols-2 gap-8">
                        {posts.map((post, index) => (
                            <Card key={index}>
                                <div className="text-6xl mb-4">{post.image}</div>
                                <div className="flex items-center gap-4 mb-3">
                                    <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                                        {post.category}
                                    </span>
                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <Calendar className="w-4 h-4" />
                                        <span>{post.date}</span>
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold mb-3">{post.title}</h3>
                                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <User className="w-4 h-4" />
                                        <span>{post.author}</span>
                                    </div>
                                    <Button variant="outline" size="sm">
                                        Read More
                                    </Button>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default BlogPage
