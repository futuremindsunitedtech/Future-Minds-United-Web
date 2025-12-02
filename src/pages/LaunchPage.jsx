import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Confetti from 'react-confetti'
import { Rocket, Calendar, Clock, Users, ArrowRight, Sparkles } from 'lucide-react'
import Button from '../components/Button'

const LaunchPage = () => {
    const navigate = useNavigate()
    const [countdown, setCountdown] = useState(null)
    const [showConfetti, setShowConfetti] = useState(false)
    const [launched, setLaunched] = useState(false)
    const [windowSize, setWindowSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight,
    })

    useEffect(() => {
        const handleResize = () => {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight,
            })
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    const handleLaunch = () => {
        if (launched) return

        // Start countdown
        let count = 5
        setCountdown(count)

        const countdownInterval = setInterval(() => {
            count--
            if (count > 0) {
                setCountdown(count)
            } else {
                clearInterval(countdownInterval)
                setCountdown('🚀')
                setShowConfetti(true)
                setLaunched(true)

                // Redirect after celebration
                setTimeout(() => {
                    navigate('/')
                }, 5000)
            }
        }, 1000)
    }

    const chiefGuests = [
        {
            name: 'Dr. Sarah Johnson',
            title: 'Chief Technology Officer',
            organization: 'Global Tech Innovations',
            bio: 'Pioneering leader in educational technology with 15+ years of experience empowering young minds through innovative digital solutions.',
            photo: null,
        },
        {
            name: 'Prof. Michael Chen',
            title: 'Dean of Computer Science',
            organization: 'International University of Technology',
            bio: 'Renowned educator and researcher dedicated to fostering the next generation of tech leaders and promoting inclusive STEM education worldwide.',
            photo: null,
        },
    ]

    return (
        <div className="min-h-screen bg-gradient-hero relative overflow-hidden">
            {showConfetti && (
                <Confetti
                    width={windowSize.width}
                    height={windowSize.height}
                    recycle={false}
                    numberOfPieces={500}
                />
            )}

            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-secondary-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
            </div>

            <div className="relative z-10 container-custom py-12 md:py-20">
                {/* Hero Section */}
                <div className="text-center mb-16 animate-fade-in">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full mb-6">
                        <Sparkles className="w-5 h-5 text-yellow-300" />
                        <span className="text-white font-medium">Special Event</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold font-heading text-white mb-6 animate-slide-up">
                        Official Launch Ceremony
                    </h1>
                    <p className="text-2xl md:text-3xl text-white/90 mb-8 animate-slide-up">
                        Future Minds United Goes Live
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-6 text-white/80">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5" />
                            <span>December 1, 2025</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-5 h-5" />
                            <span>11:59 PM IST</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Users className="w-5 h-5" />
                            <span>Global Virtual Event</span>
                        </div>
                    </div>
                </div>

                {/* Chief Guests Section */}
                <div className="mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12">
                        Honored Chief Guests
                    </h2>

                    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {chiefGuests.map((guest, index) => (
                            <div
                                key={index}
                                className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 animate-scale-in"
                                style={{ animationDelay: `${index * 0.2}s` }}
                            >
                                <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-white/20 to-white/5 border-4 border-white/30 flex items-center justify-center text-white text-5xl font-bold overflow-hidden">
                                    {guest.photo ? (
                                        <img src={guest.photo} alt={guest.name} className="w-full h-full object-cover" />
                                    ) : (
                                        guest.name.charAt(0)
                                    )}
                                </div>

                                <h3 className="text-2xl font-bold text-white text-center mb-2">
                                    {guest.name}
                                </h3>
                                <p className="text-secondary-300 font-medium text-center mb-1">
                                    {guest.title}
                                </p>
                                <p className="text-white/70 text-sm text-center mb-4">
                                    {guest.organization}
                                </p>
                                <p className="text-white/80 text-center text-sm leading-relaxed">
                                    {guest.bio}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Launch Button */}
                <div className="text-center mb-16">
                    {countdown !== null ? (
                        <div className="inline-flex flex-col items-center gap-4">
                            <div className="text-8xl md:text-9xl font-bold text-white animate-pulse">
                                {countdown}
                            </div>
                            {countdown === '🚀' && (
                                <p className="text-2xl text-white font-semibold animate-bounce">
                                    Launching Future Minds United!
                                </p>
                            )}
                        </div>
                    ) : (
                        <div className="inline-flex flex-col items-center gap-6">
                            <Button
                                onClick={handleLaunch}
                                variant="accent"
                                size="lg"
                                className="text-2xl px-12 py-6 shadow-2xl hover:shadow-accent-500/50 animate-pulse-slow"
                                disabled={launched}
                            >
                                <Rocket className="w-8 h-8" />
                                {launched ? 'Launched!' : 'Launch Website'}
                            </Button>
                            <p className="text-white/70 text-sm">
                                Click to officially launch Future Minds United
                            </p>
                        </div>
                    )}
                </div>

                {/* Event Details */}
                <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 md:p-12 mb-8">
                    <h3 className="text-2xl font-bold text-white mb-6 text-center">
                        About This Ceremony
                    </h3>

                    <div className="space-y-4 text-white/80 leading-relaxed">
                        <p>
                            Welcome to the official launch ceremony of <span className="font-bold text-white">Future Minds United</span> -
                            a global community dedicated to empowering young tech minds worldwide.
                        </p>
                        <p>
                            Today marks the beginning of an incredible journey where students from across the globe will come together
                            to learn, build, collaborate, and create meaningful impact through technology.
                        </p>
                        <p>
                            We are honored to have distinguished guests joining us for this momentous occasion. Together, we will
                            unlock opportunities, foster innovation, and build a brighter future for the next generation of tech leaders.
                        </p>
                    </div>

                    <div className="mt-8 pt-8 border-t border-white/20">
                        <h4 className="text-xl font-bold text-white mb-4">Message from Founders</h4>
                        <p className="text-white/80 italic leading-relaxed">
                            "Future Minds United is more than just a community - it's a movement. A movement to democratize
                            technology education, to break down barriers, and to empower every young mind with the tools and
                            knowledge they need to shape the future. Welcome to the family!"
                        </p>
                    </div>
                </div>

                {/* Skip Option */}
                {!launched && (
                    <div className="text-center">
                        <button
                            onClick={() => navigate('/')}
                            className="text-white/70 hover:text-white transition-colors inline-flex items-center gap-2 group"
                        >
                            <span>Skip to Website</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default LaunchPage
