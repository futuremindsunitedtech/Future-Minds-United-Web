import React, { useState } from 'react'
import { Users, Heart, CheckCircle, Shield } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'

const JoinPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        country: '',
        interests: '',
        skills: '',
        sig: '',
    })

    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 3000)
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const membershipTypes = [
        {
            title: 'General Member',
            description: 'Access to all resources, events, and community channels',
            features: ['Join Discord server', 'Access knowledge hub', 'Attend events', 'Network with peers'],
            icon: Users,
        },
        {
            title: 'Active Contributor',
            description: 'Participate in projects and earn recognition',
            features: ['All General benefits', 'Join project teams', 'Earn badges & points', 'Contribute to open source'],
            icon: Heart,
        },
        {
            title: 'Core Member',
            description: 'Leadership roles and decision-making privileges',
            features: ['All Contributor benefits', 'Lead SIGs or projects', 'Mentor new members', 'Shape community direction'],
            icon: CheckCircle,
        },
    ]

    const volunteerRoles = [
        { title: 'Community Manager', description: 'Help onboard new members and moderate channels' },
        { title: 'SIG Assistant', description: 'Support SIG leads with organizing meetings and projects' },
        { title: 'Event Host', description: 'Organize and facilitate workshops and meetups' },
        { title: 'Content Creator', description: 'Create tutorials, blogs, and educational content' },
        { title: 'Mentor', description: 'Guide and support junior members in their learning journey' },
    ]

    return (
        <div>
            {/* Hero */}
            <section className="section-padding bg-gradient-hero text-white">
                <div className="container-custom text-center">
                    <Users className="w-16 h-16 mx-auto mb-6 opacity-90" />
                    <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">Join Our Community</h1>
                    <p className="text-xl text-white/90 max-w-3xl mx-auto">
                        Become part of a global movement empowering young tech minds. Learn, build, and create impact together.
                    </p>
                </div>
            </section>

            {/* Membership Types */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <SectionHeader
                        title="Membership Levels"
                        subtitle="Choose how you want to engage with our community"
                    />

                    <div className="grid md:grid-cols-3 gap-8">
                        {membershipTypes.map((type, index) => (
                            <Card key={index} className="text-center">
                                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-hero rounded-xl flex items-center justify-center">
                                    <type.icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold mb-3">{type.title}</h3>
                                <p className="text-gray-600 mb-6">{type.description}</p>
                                <ul className="text-left space-y-2 mb-6">
                                    {type.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-secondary-500 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-700">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Onboarding Steps */}
            <section className="section-padding bg-gray-50">
                <div className="container-custom">
                    <SectionHeader
                        title="Getting Started"
                        subtitle="Three simple steps to join"
                    />

                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        <Card className="text-center">
                            <div className="w-16 h-16 mx-auto mb-4 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                                1
                            </div>
                            <h3 className="text-xl font-bold mb-3">Fill Membership Form</h3>
                            <p className="text-gray-600">Complete the form below with your details and interests</p>
                        </Card>

                        <Card className="text-center">
                            <div className="w-16 h-16 mx-auto mb-4 bg-secondary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                                2
                            </div>
                            <h3 className="text-xl font-bold mb-3">Join Discord Server</h3>
                            <p className="text-gray-600">Connect with the community on our Discord server</p>
                        </Card>

                        <Card className="text-center">
                            <div className="w-16 h-16 mx-auto mb-4 bg-accent-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                                3
                            </div>
                            <h3 className="text-xl font-bold mb-3">Attend Orientation</h3>
                            <p className="text-gray-600">Join our weekly orientation session to get started</p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Membership Form */}
            <section id="form" className="section-padding bg-white">
                <div className="container-custom">
                    <div className="max-w-3xl mx-auto">
                        <SectionHeader
                            title="Membership Application"
                            subtitle="Tell us about yourself"
                        />

                        <Card>
                            {submitted ? (
                                <div className="text-center py-12">
                                    <CheckCircle className="w-16 h-16 mx-auto mb-4 text-secondary-500" />
                                    <h3 className="text-2xl font-bold mb-2">Application Submitted!</h3>
                                    <p className="text-gray-600">We'll send you a Discord invite within 24 hours.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <Input
                                        label="Full Name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />

                                    <Input
                                        label="Email Address"
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />

                                    <Input
                                        label="Country"
                                        name="country"
                                        value={formData.country}
                                        onChange={handleChange}
                                        required
                                    />

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Areas of Interest <span className="text-red-500">*</span>
                                        </label>
                                        <textarea
                                            name="interests"
                                            value={formData.interests}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                            rows="3"
                                            placeholder="e.g., AI/ML, Web Development, Cybersecurity"
                                            required
                                        ></textarea>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Technical Skills
                                        </label>
                                        <textarea
                                            name="skills"
                                            value={formData.skills}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                            rows="3"
                                            placeholder="e.g., Python, React, Machine Learning"
                                        ></textarea>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Preferred SIG
                                        </label>
                                        <select
                                            name="sig"
                                            value={formData.sig}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                        >
                                            <option value="">Select a SIG</option>
                                            <option value="ai-ml">AI & Machine Learning</option>
                                            <option value="robotics">Robotics</option>
                                            <option value="web-dev">Web Development</option>
                                            <option value="cybersecurity">Cybersecurity</option>
                                            <option value="blockchain">Blockchain</option>
                                            <option value="ar-vr">AR & VR</option>
                                            <option value="game-dev">Game Development</option>
                                            <option value="data-science">Data Science</option>
                                            <option value="research">Research & Innovation</option>
                                            <option value="quantum">Quantum Computing</option>
                                            <option value="iot">IoT</option>
                                            <option value="cloud">Cloud Computing</option>
                                        </select>
                                    </div>

                                    <Button type="submit" variant="primary" size="lg" className="w-full">
                                        Submit Application
                                    </Button>
                                </form>
                            )}
                        </Card>
                    </div>
                </div>
            </section>

            {/* Code of Conduct */}
            <section className="section-padding bg-gray-50">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <SectionHeader
                            title="Code of Conduct"
                            subtitle="Our community guidelines"
                        />

                        <Card>
                            <div className="flex items-start gap-4 mb-6">
                                <Shield className="w-8 h-8 text-primary-600 flex-shrink-0" />
                                <div>
                                    <h3 className="text-xl font-bold mb-4">Community Guidelines</h3>
                                    <ul className="space-y-3 text-gray-700">
                                        <li className="flex items-start gap-3">
                                            <span className="text-secondary-500 font-bold">✓</span>
                                            <span><strong>Respect and Inclusivity:</strong> Treat all members with respect regardless of background, experience level, or identity</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <span className="text-secondary-500 font-bold">✓</span>
                                            <span><strong>No Spam or Harassment:</strong> Keep discussions relevant and professional. Harassment of any kind will not be tolerated</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <span className="text-secondary-500 font-bold">✓</span>
                                            <span><strong>Positive Collaboration:</strong> Help others learn and grow. Share knowledge generously</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <span className="text-secondary-500 font-bold">✓</span>
                                            <span><strong>Ethical Technology Use:</strong> Use your skills responsibly and for positive impact</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Volunteer Opportunities */}
            <section id="volunteer" className="section-padding bg-white">
                <div className="container-custom">
                    <SectionHeader
                        title="Volunteer Opportunities"
                        subtitle="Help us grow and support the community"
                    />

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                        {volunteerRoles.map((role, index) => (
                            <Card key={index}>
                                <h3 className="text-lg font-bold mb-2">{role.title}</h3>
                                <p className="text-gray-600 text-sm">{role.description}</p>
                            </Card>
                        ))}
                    </div>

                    <div className="text-center">
                        <Button variant="secondary" size="lg">
                            Apply to Volunteer
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default JoinPage
