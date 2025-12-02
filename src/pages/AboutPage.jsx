import React from 'react'
import { Target, Lightbulb, Users, TrendingUp, Award, BookOpen, Code, Heart, Rocket, Globe } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import Card from '../components/Card'

const AboutPage = () => {
    const coreFunctions = [
        { icon: BookOpen, title: 'Learning Programs', description: 'Curated resources and structured learning paths' },
        { icon: Code, title: 'Community Projects', description: 'Real-world open-source collaboration' },
        { icon: Users, title: 'Mentorship', description: 'Connect with experienced professionals' },
        { icon: TrendingUp, title: 'Hackathons', description: 'Quarterly innovation challenges' },
        { icon: Globe, title: 'Outreach Initiatives', description: 'Global community building' },
        { icon: Award, title: 'Recognition System', description: 'Badges, certificates, and leaderboards' },
    ]

    const values = [
        { icon: Globe, title: 'Accessibility', description: 'Free and open to all students worldwide' },
        { icon: Users, title: 'Collaboration', description: 'Building together is better than building alone' },
        { icon: Rocket, title: 'Leadership', description: 'Empowering members to lead and innovate' },
        { icon: Heart, title: 'Inclusivity', description: 'Welcoming diverse perspectives and backgrounds' },
    ]

    return (
        <div>
            {/* Vision Section */}
            <section className="section-padding bg-gradient-hero text-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <Target className="w-16 h-16 mx-auto mb-6 opacity-90" />
                        <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">Our Vision</h1>
                        <p className="text-2xl text-white/90 leading-relaxed">
                            To create a global ecosystem where every young mind has access to technology education,
                            mentorship, and opportunities to build solutions that transform the world.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <SectionHeader
                        title="Our Mission"
                        subtitle="Four pillars that drive everything we do"
                    />

                    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        <Card gradient>
                            <Lightbulb className="w-12 h-12 text-primary-600 mb-4" />
                            <h3 className="text-2xl font-bold mb-3">Democratize Tech Education</h3>
                            <p className="text-gray-700">
                                Make quality technology education accessible to students regardless of their location or background.
                            </p>
                        </Card>

                        <Card gradient>
                            <Users className="w-12 h-12 text-secondary-600 mb-4" />
                            <h3 className="text-2xl font-bold mb-3">Foster Collaboration</h3>
                            <p className="text-gray-700">
                                Build a supportive community where students learn from each other and work together on meaningful projects.
                            </p>
                        </Card>

                        <Card gradient>
                            <Code className="w-12 h-12 text-primary-600 mb-4" />
                            <h3 className="text-2xl font-bold mb-3">Promote Open Source</h3>
                            <p className="text-gray-700">
                                Encourage contribution to open-source projects and develop real-world skills through practical experience.
                            </p>
                        </Card>

                        <Card gradient>
                            <Heart className="w-12 h-12 text-secondary-600 mb-4" />
                            <h3 className="text-2xl font-bold mb-3">Drive Social Impact</h3>
                            <p className="text-gray-700">
                                Leverage technology to solve real-world problems and create positive change in communities worldwide.
                            </p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Core Functions */}
            <section className="section-padding bg-gray-50">
                <div className="container-custom">
                    <SectionHeader
                        title="What We Do"
                        subtitle="Core functions that power our community"
                    />

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {coreFunctions.map((func, index) => (
                            <Card key={index} className="text-center">
                                <func.icon className="w-10 h-10 mx-auto mb-3 text-primary-600" />
                                <h3 className="text-lg font-bold mb-2">{func.title}</h3>
                                <p className="text-gray-600 text-sm">{func.description}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Roadmap */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <SectionHeader
                        title="Our Roadmap"
                        subtitle="Building the future in three phases"
                    />

                    <div className="max-w-4xl mx-auto space-y-8">
                        <Card className="border-l-4 border-l-green-500">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                                    1
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold mb-2">Phase 1: Launch & Foundation</h3>
                                    <p className="text-gray-600 mb-3">Building core infrastructure and initial community</p>
                                    <ul className="space-y-2 text-gray-700">
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-500 mt-1">✓</span>
                                            <span>Launch website and community platforms</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-500 mt-1">✓</span>
                                            <span>Establish first 6 Special Interest Groups</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-green-500 mt-1">✓</span>
                                            <span>Onboard 500+ founding members</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </Card>

                        <Card className="border-l-4 border-l-blue-500">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                                    2
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold mb-2">Phase 2: Growth & Expansion</h3>
                                    <p className="text-gray-600 mb-3">Scaling operations and building partnerships</p>
                                    <ul className="space-y-2 text-gray-700">
                                        <li className="flex items-start gap-2">
                                            <span className="text-blue-500 mt-1">→</span>
                                            <span>Expand to 20+ countries with local chapters</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-blue-500 mt-1">→</span>
                                            <span>Launch mentorship program with 100+ mentors</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-blue-500 mt-1">→</span>
                                            <span>Partner with universities and tech companies</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </Card>

                        <Card className="border-l-4 border-l-purple-500">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                                    3
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold mb-2">Phase 3: Scale & Global Impact</h3>
                                    <p className="text-gray-600 mb-3">Becoming a leading global tech community</p>
                                    <ul className="space-y-2 text-gray-700">
                                        <li className="flex items-start gap-2">
                                            <span className="text-purple-500 mt-1">○</span>
                                            <span>Register as official non-profit organization</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-purple-500 mt-1">○</span>
                                            <span>Establish research & innovation hub</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-purple-500 mt-1">○</span>
                                            <span>Impact 10,000+ students across 50+ countries</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="section-padding bg-gradient-primary text-white">
                <div className="container-custom">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">Our Values</h2>
                        <p className="text-xl text-white/90">The principles that guide our community</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <div key={index} className="text-center">
                                <div className="w-16 h-16 mx-auto mb-4 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center">
                                    <value.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                                <p className="text-white/80">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Sustainability */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <SectionHeader
                            title="Sustainability & Growth"
                            subtitle="Building a community that lasts"
                        />

                        <div className="space-y-6 text-gray-700 leading-relaxed">
                            <p className="text-lg">
                                Future Minds United is committed to long-term sustainability through a diversified funding model
                                that ensures we can continue serving students worldwide.
                            </p>

                            <Card>
                                <h3 className="text-xl font-bold mb-4">Our Funding Strategy</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3">
                                        <span className="text-secondary-500 font-bold">•</span>
                                        <span><strong>Corporate Sponsorships:</strong> Partnerships with tech companies aligned with our mission</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-secondary-500 font-bold">•</span>
                                        <span><strong>Educational Grants:</strong> Funding from foundations supporting STEM education</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-secondary-500 font-bold">•</span>
                                        <span><strong>Alumni Network:</strong> Contributions from successful community members</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-secondary-500 font-bold">•</span>
                                        <span><strong>Strategic Partnerships:</strong> Collaborations with universities and organizations</span>
                                    </li>
                                </ul>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default AboutPage
