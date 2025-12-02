import React from 'react'
import { Award, Trophy, Star, TrendingUp } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import Card from '../components/Card'
import AnimatedCounter from '../components/AnimatedCounter'

const RecognitionPage = () => {
    const badges = [
        { name: 'Newbie', description: 'Welcome to the community!', icon: '🌱', color: 'bg-green-100 text-green-700' },
        { name: 'Contributor', description: 'Made your first contribution', icon: '⭐', color: 'bg-blue-100 text-blue-700' },
        { name: 'Mentor', description: 'Helped 5+ members', icon: '🎓', color: 'bg-purple-100 text-purple-700' },
        { name: 'Project Lead', description: 'Led a successful project', icon: '🚀', color: 'bg-red-100 text-red-700' },
        { name: 'Event Champion', description: 'Organized 3+ events', icon: '🎪', color: 'bg-yellow-100 text-yellow-700' },
        { name: 'Code Master', description: '100+ contributions', icon: '💻', color: 'bg-indigo-100 text-indigo-700' },
    ]

    const leaderboard = [
        { rank: 1, name: 'Alex Rivera', points: 2500, contributions: 150, badge: '🏆' },
        { rank: 2, name: 'Priya Sharma', points: 2200, contributions: 130, badge: '🥈' },
        { rank: 3, name: 'Jordan Lee', points: 1900, contributions: 110, badge: '🥉' },
        { rank: 4, name: 'Maya Patel', points: 1700, contributions: 95, badge: '⭐' },
        { rank: 5, name: 'Carlos Martinez', points: 1500, contributions: 85, badge: '⭐' },
    ]

    return (
        <div>
            {/* Hero */}
            <section className="section-padding bg-gradient-hero text-white">
                <div className="container-custom text-center">
                    <Award className="w-16 h-16 mx-auto mb-6 opacity-90" />
                    <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">Recognition & Achievements</h1>
                    <p className="text-xl text-white/90 max-w-3xl mx-auto">
                        Celebrate your contributions and climb the leaderboard. Earn badges, points, and recognition!
                    </p>
                </div>
            </section>

            {/* Badge System */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <SectionHeader
                        title="Badge System"
                        subtitle="Earn badges for your achievements"
                    />

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {badges.map((badge, index) => (
                            <Card key={index} className="text-center">
                                <div className="text-6xl mb-4">{badge.icon}</div>
                                <h3 className="text-xl font-bold mb-2">{badge.name}</h3>
                                <p className="text-gray-600">{badge.description}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Points System */}
            <section className="section-padding bg-gray-50">
                <div className="container-custom">
                    <SectionHeader
                        title="How to Earn Points"
                        subtitle="Contribute and climb the leaderboard"
                    />

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                        <Card className="text-center">
                            <TrendingUp className="w-10 h-10 mx-auto mb-3 text-primary-600" />
                            <div className="text-3xl font-bold text-primary-600 mb-2">+10</div>
                            <p className="text-gray-700 font-medium">Event Participation</p>
                        </Card>

                        <Card className="text-center">
                            <Star className="w-10 h-10 mx-auto mb-3 text-secondary-600" />
                            <div className="text-3xl font-bold text-secondary-600 mb-2">+25</div>
                            <p className="text-gray-700 font-medium">Project Contribution</p>
                        </Card>

                        <Card className="text-center">
                            <Award className="w-10 h-10 mx-auto mb-3 text-accent-600" />
                            <div className="text-3xl font-bold text-accent-600 mb-2">+50</div>
                            <p className="text-gray-700 font-medium">Mentoring Session</p>
                        </Card>

                        <Card className="text-center">
                            <Trophy className="w-10 h-10 mx-auto mb-3 text-purple-600" />
                            <div className="text-3xl font-bold text-purple-600 mb-2">+100</div>
                            <p className="text-gray-700 font-medium">Content Creation</p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Leaderboard */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <SectionHeader
                        title="Community Leaderboard"
                        subtitle="Top contributors this month"
                    />

                    <div className="max-w-3xl mx-auto">
                        <Card>
                            <div className="space-y-4">
                                {leaderboard.map((member) => (
                                    <div
                                        key={member.rank}
                                        className={`flex items-center justify-between p-4 rounded-lg ${member.rank <= 3 ? 'bg-gradient-to-r from-yellow-50 to-orange-50' : 'bg-gray-50'
                                            }`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="text-3xl">{member.badge}</div>
                                            <div>
                                                <h3 className="font-bold text-lg">{member.name}</h3>
                                                <p className="text-sm text-gray-600">{member.contributions} contributions</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-2xl font-bold text-primary-600">
                                                <AnimatedCounter end={member.points} />
                                            </div>
                                            <p className="text-sm text-gray-500">points</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Hall of Fame */}
            <section className="section-padding bg-gradient-primary text-white">
                <div className="container-custom text-center">
                    <Trophy className="w-16 h-16 mx-auto mb-6 opacity-90" />
                    <h2 className="text-4xl font-bold font-heading mb-6">Hall of Fame</h2>
                    <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                        Celebrating our most outstanding contributors who have made exceptional impact on the community.
                    </p>
                </div>
            </section>
        </div>
    )
}

export default RecognitionPage
