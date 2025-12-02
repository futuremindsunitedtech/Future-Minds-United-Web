import React from 'react'
import { DollarSign, Heart, TrendingUp } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import Card from '../components/Card'
import Button from '../components/Button'

const SponsorsPage = () => {
    const packages = [
        {
            name: 'Gold Sponsor',
            amount: '$5,000+',
            benefits: ['Logo on website', 'Social media mentions', 'Event speaking slot', 'Quarterly reports', 'Direct access to talent pool'],
            color: 'from-yellow-400 to-yellow-600',
        },
        {
            name: 'Silver Sponsor',
            amount: '$2,500+',
            benefits: ['Logo on website', 'Social media mentions', 'Event booth', 'Quarterly reports'],
            color: 'from-gray-300 to-gray-500',
        },
        {
            name: 'Bronze Sponsor',
            amount: '$1,000+',
            benefits: ['Logo on website', 'Social media mentions', 'Newsletter feature'],
            color: 'from-orange-400 to-orange-600',
        },
    ]

    return (
        <div>
            {/* Hero */}
            <section className="section-padding bg-gradient-hero text-white">
                <div className="container-custom text-center">
                    <Heart className="w-16 h-16 mx-auto mb-6 opacity-90" />
                    <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">Sponsors & Sustainability</h1>
                    <p className="text-xl text-white/90 max-w-3xl mx-auto">
                        Supporting our mission to empower young tech minds worldwide through sustainable funding.
                    </p>
                </div>
            </section>

            {/* Funding Strategy */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <SectionHeader
                        title="Our Funding Model"
                        subtitle="Building a sustainable future"
                    />

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <Card className="text-center">
                            <DollarSign className="w-10 h-10 mx-auto mb-3 text-primary-600" />
                            <h3 className="font-bold mb-2">Sponsorships</h3>
                            <p className="text-gray-600 text-sm">Corporate partnerships</p>
                        </Card>

                        <Card className="text-center">
                            <TrendingUp className="w-10 h-10 mx-auto mb-3 text-secondary-600" />
                            <h3 className="font-bold mb-2">Grants</h3>
                            <p className="text-gray-600 text-sm">Educational foundations</p>
                        </Card>

                        <Card className="text-center">
                            <Heart className="w-10 h-10 mx-auto mb-3 text-red-600" />
                            <h3 className="font-bold mb-2">Donations</h3>
                            <p className="text-gray-600 text-sm">Community support</p>
                        </Card>

                        <Card className="text-center">
                            <Heart className="w-10 h-10 mx-auto mb-3 text-purple-600" />
                            <h3 className="font-bold mb-2">Partnerships</h3>
                            <p className="text-gray-600 text-sm">Strategic collaborations</p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Sponsorship Packages */}
            <section className="section-padding bg-gray-50">
                <div className="container-custom">
                    <SectionHeader
                        title="Sponsorship Packages"
                        subtitle="Choose the level that fits your organization"
                    />

                    <div className="grid md:grid-cols-3 gap-8">
                        {packages.map((pkg, index) => (
                            <Card key={index} className="text-center">
                                <div className={`w-20 h-20 mx-auto mb-4 bg-gradient-to-br ${pkg.color} rounded-full flex items-center justify-center text-white text-2xl font-bold`}>
                                    {pkg.name.charAt(0)}
                                </div>
                                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                                <p className="text-3xl font-bold text-primary-600 mb-6">{pkg.amount}</p>
                                <ul className="text-left space-y-2 mb-6">
                                    {pkg.benefits.map((benefit, i) => (
                                        <li key={i} className="flex items-start gap-2">
                                            <span className="text-secondary-500 mt-1">✓</span>
                                            <span className="text-gray-700">{benefit}</span>
                                        </li>
                                    ))}
                                </ul>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-gradient-primary text-white">
                <div className="container-custom text-center">
                    <h2 className="text-4xl font-bold font-heading mb-6">Become a Sponsor</h2>
                    <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                        Support the next generation of tech leaders and make a lasting impact.
                    </p>
                    <Button variant="accent" size="lg">
                        Contact Us About Sponsorship
                    </Button>
                </div>
            </section>
        </div>
    )
}

export default SponsorsPage
