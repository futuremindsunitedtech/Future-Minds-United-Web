import React from 'react'
import { Link } from 'react-router-dom'
import SectionHeader from '../components/SectionHeader'
import TeamMemberCard from '../components/TeamMemberCard'
import Button from '../components/Button'
import { Users } from 'lucide-react'

const TeamPage = () => {
    const founders = [
        {
            name: 'Alex Rivera',
            role: 'Co-Founder & CEO',
            bio: 'Passionate about democratizing tech education and building inclusive communities.',
            responsibilities: ['Strategic vision', 'Partnerships', 'Community growth'],
            linkedin: 'https://linkedin.com',
        },
        {
            name: 'Priya Sharma',
            role: 'Co-Founder & CTO',
            bio: 'Full-stack developer dedicated to empowering the next generation of tech leaders.',
            responsibilities: ['Technical infrastructure', 'Platform development', 'Innovation'],
            linkedin: 'https://linkedin.com',
        },
    ]

    const executives = [
        {
            name: 'Jordan Lee',
            role: 'Chief Community Officer',
            bio: 'Building vibrant communities and fostering meaningful connections.',
            responsibilities: ['Community engagement', 'Member experience', 'Event coordination'],
        },
        {
            name: 'Maya Patel',
            role: 'Chief Learning Officer',
            bio: 'Curriculum designer with expertise in online education and skill development.',
            responsibilities: ['Learning programs', 'Resource curation', 'Mentorship'],
        },
        {
            name: 'Carlos Martinez',
            role: 'Chief Impact Officer',
            bio: 'Social entrepreneur focused on technology for social good.',
            responsibilities: ['Social impact projects', 'NGO partnerships', 'Outreach'],
        },
    ]

    const sigLeads = [
        { name: 'Sarah Chen', role: 'AI/ML SIG Lead', bio: 'Machine learning researcher and educator' },
        { name: 'David Kim', role: 'Web Development SIG Lead', bio: 'Full-stack developer and open-source contributor' },
        { name: 'Aisha Mohammed', role: 'Cybersecurity SIG Lead', bio: 'Security expert passionate about ethical hacking' },
        { name: 'Lucas Silva', role: 'Blockchain SIG Lead', bio: 'Blockchain developer and crypto enthusiast' },
        { name: 'Emma Johnson', role: 'Data Science SIG Lead', bio: 'Data scientist with focus on analytics' },
        { name: 'Raj Gupta', role: 'Robotics SIG Lead', bio: 'Robotics engineer and hardware enthusiast' },
    ]

    const communityManagers = [
        { name: 'Sophie Anderson', role: 'Community Manager - Americas', bio: 'Connecting students across North and South America' },
        { name: 'Yuki Tanaka', role: 'Community Manager - Asia Pacific', bio: 'Building tech communities in APAC region' },
        { name: 'Amara Okafor', role: 'Community Manager - Africa', bio: 'Empowering African tech talent' },
        { name: 'Elena Popov', role: 'Community Manager - Europe', bio: 'Fostering collaboration across European countries' },
    ]

    return (
        <div>
            {/* Hero */}
            <section className="section-padding bg-gradient-hero text-white">
                <div className="container-custom text-center">
                    <Users className="w-16 h-16 mx-auto mb-6 opacity-90" />
                    <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">Meet Our Team</h1>
                    <p className="text-xl text-white/90 max-w-3xl mx-auto">
                        Passionate individuals dedicated to empowering young tech minds worldwide
                    </p>
                </div>
            </section>

            {/* Founders */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <SectionHeader title="Founders" subtitle="Visionaries behind Future Minds United" />
                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {founders.map((member, index) => (
                            <TeamMemberCard key={index} member={member} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Executive Chiefs */}
            <section className="section-padding bg-gray-50">
                <div className="container-custom">
                    <SectionHeader title="Executive Team" subtitle="Leading our core functions" />
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {executives.map((member, index) => (
                            <TeamMemberCard key={index} member={member} />
                        ))}
                    </div>
                </div>
            </section>

            {/* SIG Leads */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <SectionHeader title="SIG Leads" subtitle="Experts guiding our Special Interest Groups" />
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {sigLeads.map((member, index) => (
                            <TeamMemberCard key={index} member={member} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Community Managers */}
            <section className="section-padding bg-gray-50">
                <div className="container-custom">
                    <SectionHeader title="Community Managers" subtitle="Your regional connection points" />
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {communityManagers.map((member, index) => (
                            <TeamMemberCard key={index} member={member} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-gradient-primary text-white">
                <div className="container-custom text-center">
                    <h2 className="text-4xl font-bold font-heading mb-6">Want to Join Our Team?</h2>
                    <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                        We're always looking for passionate individuals to help us grow and empower more students worldwide.
                    </p>
                    <Link to="/join">
                        <Button variant="accent" size="lg">
                            Join the Team
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    )
}

export default TeamPage
