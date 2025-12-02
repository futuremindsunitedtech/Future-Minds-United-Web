import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Brain, Zap, Globe, Users, Rocket, Sparkles } from 'lucide-react'

const NeuralLaunchPage = () => {
    const navigate = useNavigate()
    const canvasRef = useRef(null)
    const [stage, setStage] = useState(0)
    const [progress, setProgress] = useState(0)
    const [isAnimating, setIsAnimating] = useState(false)
    const [particles, setParticles] = useState([])

    // Stage definitions
    const stages = [
        { name: 'Initialization', icon: Brain, color: '#00FF88', duration: 2000 },
        { name: 'Neural Sync', icon: Zap, color: '#00FFD4', duration: 2000 },
        { name: 'Network Formation', icon: Globe, color: '#00E4FF', duration: 2000 },
        { name: 'Community Activation', icon: Users, color: '#0099FF', duration: 2000 },
        { name: 'Launch Sequence', icon: Rocket, color: '#0066FF', duration: 2000 },
        { name: 'Genesis Complete', icon: Sparkles, color: '#00FF88', duration: 1500 },
    ]

    // Particle system for 3D effect
    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight

        // Create particles
        const particleCount = 150
        const newParticles = []

        for (let i = 0; i < particleCount; i++) {
            newParticles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                z: Math.random() * 1000,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                vz: Math.random() * 2 + 1,
                size: Math.random() * 3 + 1,
                opacity: Math.random() * 0.5 + 0.3,
            })
        }

        setParticles(newParticles)

        // Animation loop
        let animationId
        const animate = () => {
            ctx.fillStyle = 'rgba(10, 37, 64, 0.1)'
            ctx.fillRect(0, 0, canvas.width, canvas.height)

            newParticles.forEach((particle, index) => {
                // Update position
                particle.x += particle.vx
                particle.y += particle.vy
                particle.z -= particle.vz

                // Reset if particle goes too far
                if (particle.z <= 0) {
                    particle.z = 1000
                    particle.x = Math.random() * canvas.width
                    particle.y = Math.random() * canvas.height
                }

                // Wrap around edges
                if (particle.x < 0) particle.x = canvas.width
                if (particle.x > canvas.width) particle.x = 0
                if (particle.y < 0) particle.y = canvas.height
                if (particle.y > canvas.height) particle.y = 0

                // Calculate 3D perspective
                const scale = 1000 / (1000 + particle.z)
                const x2d = (particle.x - canvas.width / 2) * scale + canvas.width / 2
                const y2d = (particle.y - canvas.height / 2) * scale + canvas.height / 2
                const size = particle.size * scale

                // Draw particle with glow
                const gradient = ctx.createRadialGradient(x2d, y2d, 0, x2d, y2d, size * 3)
                const currentColor = stages[Math.min(stage, stages.length - 1)].color
                gradient.addColorStop(0, `${currentColor}${Math.floor(particle.opacity * 255).toString(16).padStart(2, '0')}`)
                gradient.addColorStop(1, 'rgba(0, 255, 136, 0)')

                ctx.fillStyle = gradient
                ctx.beginPath()
                ctx.arc(x2d, y2d, size * 3, 0, Math.PI * 2)
                ctx.fill()

                // Draw connections to nearby particles
                newParticles.forEach((otherParticle, otherIndex) => {
                    if (index >= otherIndex) return

                    const dx = particle.x - otherParticle.x
                    const dy = particle.y - otherParticle.y
                    const dz = particle.z - otherParticle.z
                    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz)

                    if (distance < 150) {
                        const otherScale = 1000 / (1000 + otherParticle.z)
                        const otherX2d = (otherParticle.x - canvas.width / 2) * otherScale + canvas.width / 2
                        const otherY2d = (otherParticle.y - canvas.height / 2) * otherScale + canvas.height / 2

                        ctx.strokeStyle = `${currentColor}${Math.floor((1 - distance / 150) * 0.3 * 255).toString(16).padStart(2, '0')}`
                        ctx.lineWidth = 1
                        ctx.beginPath()
                        ctx.moveTo(x2d, y2d)
                        ctx.lineTo(otherX2d, otherY2d)
                        ctx.stroke()
                    }
                })
            })

            animationId = requestAnimationFrame(animate)
        }

        animate()

        return () => {
            if (animationId) cancelAnimationFrame(animationId)
        }
    }, [stage])

    // Stage progression
    useEffect(() => {
        if (!isAnimating) return

        const currentStage = stages[stage]
        if (!currentStage) return

        const interval = setInterval(() => {
            setProgress(prev => {
                const newProgress = prev + (100 / (currentStage.duration / 50))
                if (newProgress >= 100) {
                    clearInterval(interval)
                    if (stage < stages.length - 1) {
                        setTimeout(() => {
                            setStage(s => s + 1)
                            setProgress(0)
                        }, 300)
                    } else {
                        // Launch complete - navigate to home
                        setTimeout(() => {
                            navigate('/home')
                        }, 1500)
                    }
                    return 100
                }
                return newProgress
            })
        }, 50)

        return () => clearInterval(interval)
    }, [isAnimating, stage, navigate])

    const startLaunch = () => {
        setIsAnimating(true)
    }

    const CurrentIcon = stage < stages.length ? stages[stage].icon : Sparkles
    const currentColor = stage < stages.length ? stages[stage].color : '#00FF88'

    return (
        <div className="relative w-full h-screen overflow-hidden bg-primary-900">
            {/* 3D Particle Canvas */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
                style={{ background: 'linear-gradient(135deg, #0A2540 0%, #0A2540 60%, #001a2e 100%)' }}
            />

            {/* Content Overlay */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
                {!isAnimating ? (
                    // Initial State
                    <div className="text-center animate-fade-in">
                        {/* Logo/Brain Icon with Pulse */}
                        <div className="mb-8 relative">
                            <div className="absolute inset-0 animate-ping opacity-20">
                                <Brain className="w-32 h-32 mx-auto text-secondary-500" />
                            </div>
                            <Brain className="w-32 h-32 mx-auto text-secondary-500 relative z-10 drop-shadow-[0_0_30px_rgba(0,255,136,0.6)]" />
                        </div>

                        {/* Title */}
                        <h1 className="text-6xl md:text-8xl font-bold font-heading mb-4 gradient-text animate-slide-up">
                            Future Minds United
                        </h1>

                        {/* Subtitle */}
                        <p className="text-xl md:text-2xl text-secondary-400 mb-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                            Empowering Young Tech Minds Worldwide
                        </p>

                        {/* Neural Genesis Description */}
                        <div className="max-w-2xl mx-auto mb-12 p-6 glass rounded-2xl animate-slide-up" style={{ animationDelay: '0.4s' }}>
                            <h2 className="text-2xl font-bold text-secondary-500 mb-3 flex items-center justify-center gap-2">
                                <Zap className="w-6 h-6" />
                                Neural Genesis Protocol
                            </h2>
                            <p className="text-gray-300 leading-relaxed">
                                Experience the birth of a global tech community through our revolutionary
                                6-stage neural synchronization ceremony. Watch as minds connect, networks form,
                                and innovation ignites across the digital cosmos.
                            </p>
                        </div>

                        {/* Launch Button */}
                        <button
                            onClick={startLaunch}
                            className="group relative px-12 py-6 text-xl font-bold text-primary-900 bg-secondary-500 rounded-full overflow-hidden transition-all duration-300 hover:scale-110 hover:shadow-[0_0_50px_rgba(0,255,136,0.8)] animate-scale-in"
                            style={{ animationDelay: '0.6s' }}
                        >
                            <span className="relative z-10 flex items-center gap-3">
                                <Rocket className="w-6 h-6" />
                                Initiate Neural Genesis
                                <Sparkles className="w-6 h-6" />
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-secondary-400 to-secondary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </button>

                        {/* Skip Option */}
                        <button
                            onClick={() => navigate('/home')}
                            className="mt-8 text-gray-400 hover:text-secondary-500 transition-colors duration-300 text-sm"
                        >
                            Skip ceremony and enter directly →
                        </button>
                    </div>
                ) : (
                    // Animation State
                    <div className="text-center w-full max-w-4xl">
                        {/* Current Stage Icon */}
                        <div className="mb-8 relative">
                            <div
                                className="absolute inset-0 animate-ping opacity-30"
                                style={{ animationDuration: '1s' }}
                            >
                                <CurrentIcon
                                    className="w-24 h-24 mx-auto"
                                    style={{ color: currentColor }}
                                />
                            </div>
                            <CurrentIcon
                                className="w-24 h-24 mx-auto relative z-10 animate-pulse"
                                style={{
                                    color: currentColor,
                                    filter: `drop-shadow(0 0 30px ${currentColor})`
                                }}
                            />
                        </div>

                        {/* Stage Name */}
                        <h2
                            className="text-4xl md:text-6xl font-bold font-heading mb-8 animate-slide-up"
                            style={{ color: currentColor }}
                        >
                            {stage < stages.length ? stages[stage].name : 'Complete'}
                        </h2>

                        {/* Progress Bar */}
                        <div className="w-full max-w-2xl mx-auto mb-8">
                            <div className="h-3 bg-primary-800 rounded-full overflow-hidden border border-secondary-500/30">
                                <div
                                    className="h-full transition-all duration-100 ease-linear rounded-full"
                                    style={{
                                        width: `${progress}%`,
                                        background: `linear-gradient(90deg, ${currentColor}, ${currentColor}dd)`,
                                        boxShadow: `0 0 20px ${currentColor}`
                                    }}
                                />
                            </div>
                        </div>

                        {/* Stage Indicators */}
                        <div className="flex justify-center gap-4 mb-8">
                            {stages.map((s, index) => (
                                <div
                                    key={index}
                                    className={`w-3 h-3 rounded-full transition-all duration-300 ${index < stage
                                            ? 'bg-secondary-500 scale-125'
                                            : index === stage
                                                ? 'bg-secondary-500 scale-150 animate-pulse'
                                                : 'bg-primary-700'
                                        }`}
                                    style={{
                                        boxShadow: index <= stage ? `0 0 10px ${s.color}` : 'none'
                                    }}
                                />
                            ))}
                        </div>

                        {/* Stage Messages */}
                        <div className="text-gray-300 text-lg animate-fade-in">
                            {stage === 0 && "Initializing neural pathways..."}
                            {stage === 1 && "Synchronizing global network nodes..."}
                            {stage === 2 && "Forming community connections..."}
                            {stage === 3 && "Activating member consciousness..."}
                            {stage === 4 && "Preparing for launch sequence..."}
                            {stage === 5 && "🎉 Welcome to Future Minds United! 🎉"}
                        </div>

                        {/* Dual Neural Sync Visualization */}
                        <div className="mt-12 flex justify-center gap-8">
                            <div className="relative">
                                <div className="w-16 h-16 rounded-full border-4 border-secondary-500 animate-ping opacity-50" />
                                <div className="absolute inset-0 w-16 h-16 rounded-full border-4 border-secondary-500" style={{ borderTopColor: 'transparent', animation: 'spin 1s linear infinite' }} />
                            </div>
                            <div className="relative">
                                <div className="w-16 h-16 rounded-full border-4 border-secondary-400 animate-ping opacity-50" style={{ animationDelay: '0.5s' }} />
                                <div className="absolute inset-0 w-16 h-16 rounded-full border-4 border-secondary-400" style={{ borderTopColor: 'transparent', animation: 'spin 1s linear infinite reverse' }} />
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Ambient Glow Effects */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-secondary-500/10 rounded-full blur-[100px] animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
    )
}

export default NeuralLaunchPage
