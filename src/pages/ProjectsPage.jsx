import React, { useState } from 'react'
import { Filter } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import ProjectCard from '../components/ProjectCard'
import Card from '../components/Card'
import Button from '../components/Button'

const ProjectsPage = () => {
    const [filter, setFilter] = useState('all')

    const projects = [
        {
            title: 'EduConnect',
            description: 'Platform connecting students with mentors and educational resources in underserved communities.',
            techStack: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
            status: 'Active',
            category: 'social-impact',
            github: 'https://github.com',
        },
        {
            title: 'HealthTrack AI',
            description: 'AI-powered health monitoring system for early disease detection and preventive care.',
            techStack: ['Python', 'TensorFlow', 'Flask', 'React'],
            status: 'Active',
            category: 'social-impact',
            github: 'https://github.com',
            demo: 'https://demo.com',
        },
        {
            title: 'Community Dashboard',
            description: 'Internal dashboard for managing community members, events, and projects.',
            techStack: ['React', 'Firebase', 'Tailwind CSS'],
            status: 'Active',
            category: 'internal',
            github: 'https://github.com',
        },
        {
            title: 'Climate Data Analyzer',
            description: 'Tool for analyzing and visualizing climate change data from multiple sources.',
            techStack: ['Python', 'Pandas', 'Plotly', 'FastAPI'],
            status: 'Completed',
            category: 'social-impact',
            github: 'https://github.com',
        },
        {
            title: 'Open Source Contributor Bot',
            description: 'Bot that helps new contributors find good first issues in open-source projects.',
            techStack: ['Python', 'GitHub API', 'Discord.py'],
            status: 'Active',
            category: 'tools',
            github: 'https://github.com',
        },
        {
            title: 'Digital Literacy Platform',
            description: 'Teaching basic digital skills to elderly and underserved populations.',
            techStack: ['Vue.js', 'Django', 'PostgreSQL'],
            status: 'Completed',
            category: 'social-impact',
            github: 'https://github.com',
        },
    ]

    const filteredProjects = filter === 'all'
        ? projects
        : projects.filter(p => p.status.toLowerCase() === filter || p.category === filter)

    return (
        <div>
            {/* Hero */}
            <section className="section-padding bg-gradient-hero text-white">
                <div className="container-custom text-center">
                    <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">Community Projects</h1>
                    <p className="text-xl text-white/90 max-w-3xl mx-auto">
                        Explore innovative projects built by our community. Contribute to open-source and make an impact.
                    </p>
                </div>
            </section>

            {/* Intro */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <p className="text-lg text-gray-700 leading-relaxed mb-8">
                            At Future Minds United, we believe in learning by doing. Our community members collaborate on
                            real-world projects that solve actual problems. From social impact initiatives to cutting-edge
                            tech experiments, there's something for everyone.
                        </p>
                    </div>
                </div>
            </section>

            {/* Filters */}
            <section className="section-padding bg-gray-50">
                <div className="container-custom">
                    <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
                        <Filter className="w-5 h-5 text-gray-500" />
                        <button
                            onClick={() => setFilter('all')}
                            className={`px-6 py-2 rounded-full font-medium transition-all ${filter === 'all'
                                    ? 'bg-primary-600 text-white'
                                    : 'bg-white text-gray-700 hover:bg-primary-50'
                                }`}
                        >
                            All Projects
                        </button>
                        <button
                            onClick={() => setFilter('active')}
                            className={`px-6 py-2 rounded-full font-medium transition-all ${filter === 'active'
                                    ? 'bg-primary-600 text-white'
                                    : 'bg-white text-gray-700 hover:bg-primary-50'
                                }`}
                        >
                            Active
                        </button>
                        <button
                            onClick={() => setFilter('completed')}
                            className={`px-6 py-2 rounded-full font-medium transition-all ${filter === 'completed'
                                    ? 'bg-primary-600 text-white'
                                    : 'bg-white text-gray-700 hover:bg-primary-50'
                                }`}
                        >
                            Completed
                        </button>
                        <button
                            onClick={() => setFilter('social-impact')}
                            className={`px-6 py-2 rounded-full font-medium transition-all ${filter === 'social-impact'
                                    ? 'bg-primary-600 text-white'
                                    : 'bg-white text-gray-700 hover:bg-primary-50'
                                }`}
                        >
                            Social Impact
                        </button>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredProjects.map((project, index) => (
                            <ProjectCard key={index} project={project} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Contribution Guide */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <SectionHeader
                            title="How to Contribute"
                            subtitle="Join our open-source community"
                        />

                        <Card>
                            <h3 className="text-xl font-bold mb-4">Getting Started with Open Source</h3>
                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
                                    <div>
                                        <h4 className="font-bold mb-1">Fork the Repository</h4>
                                        <p className="text-gray-600 text-sm">Create your own copy of the project on GitHub</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
                                    <div>
                                        <h4 className="font-bold mb-1">Clone & Branch</h4>
                                        <p className="text-gray-600 text-sm">Clone to your machine and create a new branch for your feature</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
                                    <div>
                                        <h4 className="font-bold mb-1">Make Changes</h4>
                                        <p className="text-gray-600 text-sm">Write clean code, follow project guidelines, and test thoroughly</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">4</div>
                                    <div>
                                        <h4 className="font-bold mb-1">Submit Pull Request</h4>
                                        <p className="text-gray-600 text-sm">Push your changes and create a PR with a clear description</p>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Submit Project */}
            <section className="section-padding bg-gradient-primary text-white">
                <div className="container-custom text-center">
                    <h2 className="text-4xl font-bold font-heading mb-6">Have a Project Idea?</h2>
                    <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                        Share your project with the community and find collaborators to bring it to life.
                    </p>
                    <Button variant="accent" size="lg">
                        Submit New Project
                    </Button>
                </div>
            </section>
        </div>
    )
}

export default ProjectsPage
