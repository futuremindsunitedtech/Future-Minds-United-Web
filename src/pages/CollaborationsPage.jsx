import React from 'react'
import { Handshake, Globe, Building } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import Card from '../components/Card'
import Button from '../components/Button'

const CollaborationsPage = () => {
    const partners = [
        { name: 'Tech University', type: 'University', logo: '🎓' },
        { name: 'Code for Good NGO', type: 'NGO', logo: '❤️' },
        { name: 'Global Tech Club', type: 'Community', logo: '🌐' },
        { name: 'Innovation Hub', type: 'Organization', logo: '💡' },
    ]

    return (
        <div>
            {/* Hero */}
            <section className="section-padding bg-gradient-hero text-white">
                <div className="container-custom text-center">
                    <Handshake className="w-16 h-16 mx-auto mb-6 opacity-90" />
                    <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">Collaborations & Partnerships</h1>
                    <p className="text-xl text-white/90 max-w-3xl mx-auto">
                        Building bridges with organizations worldwide to amplify our impact and create more opportunities.
                    </p>
                </div>
            </section>

            {/* Partners */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <SectionHeader
                        title="Our Partners"
                        subtitle="Organizations we collaborate with"
                    />

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {partners.map((partner, index) => (
                            <Card key={index} className="text-center">
                                <div className="text-6xl mb-4">{partner.logo}</div>
                                <h3 className="text-xl font-bold mb-2">{partner.name}</h3>
                                <p className="text-gray-600">{partner.type}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Become Partner */}
            <section className="section-padding bg-gradient-primary text-white">
                <div className="container-custom text-center">
                    <Building className="w-16 h-16 mx-auto mb-6 opacity-90" />
                    <h2 className="text-4xl font-bold font-heading mb-6">Become a Partner</h2>
                    <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                        Interested in partnering with us? Let's create impact together.
                    </p>
                    <Button variant="accent" size="lg">
                        Contact Us
                    </Button>
                </div>
            </section>
        </div>
    )
}

export default CollaborationsPage
