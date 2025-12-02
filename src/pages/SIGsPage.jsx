import React from 'react'
import { Brain, Bot, Globe, Shield, Link, Glasses, Gamepad2, Database, Lightbulb, Atom, Wifi, Cloud } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import SIGCard from '../components/SIGCard'
import Card from '../components/Card'

const SIGsPage = () => {
    const sigs = [
        {
            name: 'AI & Machine Learning',
            category: 'Artificial Intelligence',
            icon: Brain,
            description: 'Explore neural networks, deep learning, and AI applications. Build intelligent systems that learn and adapt.',
            goals: ['Deep learning fundamentals', 'Computer vision projects', 'NLP applications', 'AI ethics discussions'],
            meeting: 'Every Tuesday, 7 PM UTC',
            lead: 'Sarah Chen',
        },
        {
            name: 'Robotics',
            category: 'Hardware & Automation',
            icon: Bot,
            description: 'Design, build, and program robots. From Arduino basics to advanced autonomous systems.',
            goals: ['Arduino & Raspberry Pi', 'Robot design & fabrication', 'Autonomous navigation', 'Competition preparation'],
            meeting: 'Every Wednesday, 6 PM UTC',
            lead: 'Raj Gupta',
        },
        {
            name: 'Web Development',
            category: 'Software Development',
            icon: Globe,
            description: 'Master modern web technologies. Build responsive, scalable web applications from frontend to backend.',
            goals: ['React & modern frameworks', 'Backend development', 'Full-stack projects', 'Web performance'],
            meeting: 'Every Monday, 8 PM UTC',
            lead: 'David Kim',
        },
        {
            name: 'Cybersecurity',
            category: 'Security & Privacy',
            icon: Shield,
            description: 'Learn ethical hacking, penetration testing, and security best practices to protect digital systems.',
            goals: ['Ethical hacking basics', 'Network security', 'CTF competitions', 'Security certifications'],
            meeting: 'Every Thursday, 7 PM UTC',
            lead: 'Aisha Mohammed',
        },
        {
            name: 'Blockchain',
            category: 'Distributed Systems',
            icon: Link,
            description: 'Dive into blockchain technology, smart contracts, and decentralized applications.',
            goals: ['Blockchain fundamentals', 'Smart contract development', 'DApp creation', 'Crypto economics'],
            meeting: 'Every Friday, 6 PM UTC',
            lead: 'Lucas Silva',
        },
        {
            name: 'AR & VR',
            category: 'Extended Reality',
            icon: Glasses,
            description: 'Create immersive experiences with augmented and virtual reality technologies.',
            goals: ['Unity & Unreal basics', 'AR applications', 'VR game development', 'Spatial computing'],
            meeting: 'Every Saturday, 5 PM UTC',
            lead: 'Maria Garcia',
        },
        {
            name: 'Game Development',
            category: 'Interactive Media',
            icon: Gamepad2,
            description: 'Design and develop engaging games. Learn game engines, mechanics, and storytelling.',
            goals: ['Game design principles', 'Unity/Unreal projects', '2D & 3D games', 'Game jams'],
            meeting: 'Every Sunday, 4 PM UTC',
            lead: 'Alex Turner',
        },
        {
            name: 'Data Science',
            category: 'Analytics & Insights',
            icon: Database,
            description: 'Analyze data, build predictive models, and extract insights from complex datasets.',
            goals: ['Python for data science', 'Statistical analysis', 'Data visualization', 'ML models'],
            meeting: 'Every Monday, 6 PM UTC',
            lead: 'Emma Johnson',
        },
        {
            name: 'Research & Innovation',
            category: 'Academic Research',
            icon: Lightbulb,
            description: 'Conduct cutting-edge research and publish papers on emerging technologies.',
            goals: ['Research methodology', 'Paper writing', 'Conference presentations', 'Innovation projects'],
            meeting: 'Every Tuesday, 5 PM UTC',
            lead: 'Dr. James Wilson',
        },
        {
            name: 'Quantum Computing',
            category: 'Advanced Computing',
            icon: Atom,
            description: 'Explore quantum algorithms, quantum programming, and the future of computing.',
            goals: ['Quantum mechanics basics', 'Qiskit programming', 'Quantum algorithms', 'Research papers'],
            meeting: 'Every Wednesday, 8 PM UTC',
            lead: 'Dr. Lisa Zhang',
        },
        {
            name: 'IoT (Internet of Things)',
            category: 'Connected Devices',
            icon: Wifi,
            description: 'Build smart devices and connected systems. From sensors to cloud integration.',
            goals: ['Sensor programming', 'MQTT & protocols', 'Smart home projects', 'Industrial IoT'],
            meeting: 'Every Thursday, 6 PM UTC',
            lead: 'Ahmed Hassan',
        },
        {
            name: 'Cloud Computing',
            category: 'Infrastructure & DevOps',
            icon: Cloud,
            description: 'Master cloud platforms, DevOps practices, and scalable infrastructure design.',
            goals: ['AWS/Azure/GCP', 'Docker & Kubernetes', 'CI/CD pipelines', 'Cloud architecture'],
            meeting: 'Every Friday, 7 PM UTC',
            lead: 'Nina Patel',
        },
    ]

    return (
        <div>
            {/* Hero */}
            <section className="section-padding bg-gradient-hero text-white">
                <div className="container-custom text-center">
                    <Lightbulb className="w-16 h-16 mx-auto mb-6 opacity-90" />
                    <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">Special Interest Groups</h1>
                    <p className="text-xl text-white/90 max-w-3xl mx-auto">
                        Join focused communities of learners passionate about specific technologies.
                        Collaborate, learn, and build together.
                    </p>
                </div>
            </section>

            {/* What are SIGs */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <SectionHeader
                            title="What are SIGs?"
                            subtitle="Focused communities within our larger ecosystem"
                        />

                        <div className="grid md:grid-cols-3 gap-6 mb-8">
                            <Card className="text-center">
                                <div className="text-4xl mb-3">🎯</div>
                                <h3 className="font-bold mb-2">Focused Learning</h3>
                                <p className="text-gray-600 text-sm">Deep dive into specific technologies with like-minded peers</p>
                            </Card>

                            <Card className="text-center">
                                <div className="text-4xl mb-3">🤝</div>
                                <h3 className="font-bold mb-2">Weekly Meetings</h3>
                                <p className="text-gray-600 text-sm">Regular sessions with expert leads and collaborative projects</p>
                            </Card>

                            <Card className="text-center">
                                <div className="text-4xl mb-3">🚀</div>
                                <h3 className="font-bold mb-2">Real Projects</h3>
                                <p className="text-gray-600 text-sm">Work on hands-on projects and build your portfolio</p>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* All SIGs */}
            <section className="section-padding bg-gray-50">
                <div className="container-custom">
                    <SectionHeader
                        title="Active SIGs"
                        subtitle="Choose your area of interest and start learning"
                    />

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {sigs.map((sig, index) => (
                            <SIGCard key={index} sig={sig} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Start New SIG */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="max-w-3xl mx-auto">
                        <SectionHeader
                            title="Don't See Your Interest?"
                            subtitle="Propose a new SIG and lead the community"
                        />

                        <Card>
                            <h3 className="text-xl font-bold mb-4">Start a New SIG</h3>
                            <p className="text-gray-600 mb-6">
                                Have a passion for a technology not covered here? We encourage members to propose and lead new SIGs.
                                Fill out the form below to get started.
                            </p>

                            <form className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">SIG Name *</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                        placeholder="e.g., Mobile App Development"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                                    <textarea
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                        rows="4"
                                        placeholder="What will this SIG focus on?"
                                    ></textarea>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Proposed Lead (Your Name) *</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Why This SIG? *</label>
                                    <textarea
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                        rows="3"
                                        placeholder="Why is this SIG important for the community?"
                                    ></textarea>
                                </div>

                                <button type="submit" className="btn btn-primary w-full">
                                    Submit Proposal
                                </button>
                            </form>
                        </Card>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default SIGsPage
