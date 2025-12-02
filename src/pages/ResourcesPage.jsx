import React, { useState } from 'react'
import { BookOpen, Video, FileText, Github, Briefcase } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import Card from '../components/Card'
import Button from '../components/Button'

const ResourcesPage = () => {
    const [activeTab, setActiveTab] = useState('roadmaps')

    const tabs = [
        { id: 'roadmaps', label: 'Roadmaps & Guides', icon: BookOpen },
        { id: 'tutorials', label: 'Tutorials', icon: Video },
        { id: 'research', label: 'Research Papers', icon: FileText },
        { id: 'repos', label: 'Project Repos', icon: Github },
        { id: 'career', label: 'Career Resources', icon: Briefcase },
    ]

    const resources = {
        roadmaps: [
            { title: 'Full-Stack Web Development Roadmap', type: 'PDF', link: '#', tags: ['Web Dev', 'Beginner'] },
            { title: 'AI/ML Learning Path 2025', type: 'PDF', link: '#', tags: ['AI', 'Intermediate'] },
            { title: 'Cybersecurity Career Guide', type: 'PDF', link: '#', tags: ['Security', 'All Levels'] },
            { title: 'Data Science from Scratch', type: 'PDF', link: '#', tags: ['Data Science', 'Beginner'] },
        ],
        tutorials: [
            { title: 'React Crash Course', type: 'Video', link: '#', tags: ['React', 'Beginner'] },
            { title: 'Python for Data Science', type: 'Video Series', link: '#', tags: ['Python', 'Intermediate'] },
            { title: 'Building REST APIs with Node.js', type: 'Tutorial', link: '#', tags: ['Backend', 'Intermediate'] },
            { title: 'Introduction to Machine Learning', type: 'Video', link: '#', tags: ['ML', 'Beginner'] },
        ],
        research: [
            { title: 'Advances in Neural Networks 2024', type: 'PDF', link: '#', tags: ['AI', 'Research'] },
            { title: 'Blockchain Scalability Solutions', type: 'PDF', link: '#', tags: ['Blockchain', 'Research'] },
            { title: 'Quantum Computing Applications', type: 'PDF', link: '#', tags: ['Quantum', 'Research'] },
        ],
        repos: [
            { title: 'React Project Starter Template', type: 'GitHub', link: '#', tags: ['React', 'Template'] },
            { title: 'Python ML Toolkit', type: 'GitHub', link: '#', tags: ['Python', 'ML'] },
            { title: 'Full-Stack MERN Boilerplate', type: 'GitHub', link: '#', tags: ['MERN', 'Template'] },
        ],
        career: [
            { title: 'Tech Resume Template', type: 'PDF', link: '#', tags: ['Resume', 'Career'] },
            { title: 'Interview Preparation Guide', type: 'PDF', link: '#', tags: ['Interview', 'Career'] },
            { title: 'Salary Negotiation Tips', type: 'Article', link: '#', tags: ['Career', 'Tips'] },
        ],
    }

    return (
        <div>
            {/* Hero */}
            <section className="section-padding bg-gradient-hero text-white">
                <div className="container-custom text-center">
                    <BookOpen className="w-16 h-16 mx-auto mb-6 opacity-90" />
                    <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">Knowledge Hub</h1>
                    <p className="text-xl text-white/90 max-w-3xl mx-auto">
                        Curated resources to accelerate your learning journey. From roadmaps to tutorials to career guidance.
                    </p>
                </div>
            </section>

            {/* Tabs */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="flex flex-wrap justify-center gap-4 mb-12">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${activeTab === tab.id
                                        ? 'bg-gradient-primary text-white shadow-lg'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                <tab.icon className="w-5 h-5" />
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {resources[activeTab].map((resource, index) => (
                            <Card key={index}>
                                <div className="flex items-start justify-between mb-3">
                                    <h3 className="text-lg font-bold flex-1">{resource.title}</h3>
                                    <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs font-medium">
                                        {resource.type}
                                    </span>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {resource.tags.map((tag, i) => (
                                        <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <Button variant="outline" size="sm" className="w-full">
                                    Access Resource
                                </Button>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Career Guidance */}
            <section className="section-padding bg-gray-50">
                <div className="container-custom">
                    <SectionHeader
                        title="Career Guidance"
                        subtitle="Resources to help you land your dream tech job"
                    />

                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        <Card className="text-center">
                            <FileText className="w-12 h-12 mx-auto mb-4 text-primary-600" />
                            <h3 className="text-xl font-bold mb-3">Resume Templates</h3>
                            <p className="text-gray-600 mb-4">Professional templates optimized for tech roles</p>
                            <Button variant="primary" size="sm">Download</Button>
                        </Card>

                        <Card className="text-center">
                            <Video className="w-12 h-12 mx-auto mb-4 text-secondary-600" />
                            <h3 className="text-xl font-bold mb-3">Mock Interviews</h3>
                            <p className="text-gray-600 mb-4">Practice with experienced professionals</p>
                            <Button variant="secondary" size="sm">Book Session</Button>
                        </Card>

                        <Card className="text-center">
                            <Briefcase className="w-12 h-12 mx-auto mb-4 text-accent-600" />
                            <h3 className="text-xl font-bold mb-3">Mentor Directory</h3>
                            <p className="text-gray-600 mb-4">Connect with industry mentors</p>
                            <Button variant="accent" size="sm">Browse Mentors</Button>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Contribute */}
            <section className="section-padding bg-gradient-primary text-white">
                <div className="container-custom text-center">
                    <h2 className="text-4xl font-bold font-heading mb-6">Share Your Knowledge</h2>
                    <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                        Have a great resource to share? Help the community grow by contributing your knowledge.
                    </p>
                    <Button variant="accent" size="lg">
                        Share a Resource
                    </Button>
                </div>
            </section>
        </div>
    )
}

export default ResourcesPage
