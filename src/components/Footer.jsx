import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Instagram, Linkedin, Twitter, Youtube, Github, Mail, Rocket, Send } from 'lucide-react'
import Button from './Button'

const Footer = () => {
    const [email, setEmail] = useState('')
    const [subscribed, setSubscribed] = useState(false)

    const handleSubscribe = (e) => {
        e.preventDefault()
        if (email) {
            setSubscribed(true)
            setTimeout(() => {
                setEmail('')
                setSubscribed(false)
            }, 3000)
        }
    }

    const quickLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Team', path: '/team' },
        { name: 'SIGs', path: '/sigs' },
        { name: 'Projects', path: '/projects' },
        { name: 'Resources', path: '/resources' },
        { name: 'Events', path: '/events' },
    ]

    const communityLinks = [
        { name: 'Join Community', path: '/join' },
        { name: 'Recognition', path: '/recognition' },
        { name: 'Collaborations', path: '/collaborations' },
        { name: 'Sponsors', path: '/sponsors' },
        { name: 'Blog', path: '/blog' },
        { name: 'Contact', path: '/contact' },
    ]

    const socialLinks = [
        { icon: Instagram, url: 'https://instagram.com', label: 'Instagram' },
        { icon: Linkedin, url: 'https://linkedin.com', label: 'LinkedIn' },
        { icon: Twitter, url: 'https://twitter.com', label: 'Twitter' },
        { icon: Youtube, url: 'https://youtube.com', label: 'YouTube' },
        { icon: Github, url: 'https://github.com', label: 'GitHub' },
    ]

    return (
        <footer className="bg-gradient-dark text-white">
            <div className="container-custom py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Section */}
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center">
                                <Rocket className="w-7 h-7 text-white" />
                            </div>
                            <h3 className="text-xl font-bold font-heading">
                                Future Minds United
                            </h3>
                        </div>
                        <p className="text-gray-300 mb-4">
                            Empowering young tech minds worldwide through collaboration, innovation, and social impact.
                        </p>
                        <div className="flex items-center gap-2 text-gray-300">
                            <Mail className="w-5 h-5" />
                            <a href="mailto:info@futuremindsunited.org" className="hover:text-secondary-400 transition-colors">
                                info@futuremindsunited.org
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            {quickLinks.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-gray-300 hover:text-secondary-400 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Community Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Community</h4>
                        <ul className="space-y-2">
                            {communityLinks.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-gray-300 hover:text-secondary-400 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Stay Updated</h4>
                        <p className="text-gray-300 mb-4 text-sm">
                            Subscribe to our newsletter for latest updates and opportunities.
                        </p>
                        <form onSubmit={handleSubscribe} className="space-y-3">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:ring-2 focus:ring-secondary-500 focus:border-transparent"
                                required
                            />
                            <Button
                                type="submit"
                                variant="secondary"
                                size="sm"
                                className="w-full"
                            >
                                {subscribed ? 'Subscribed!' : 'Subscribe'}
                                <Send className="w-4 h-4" />
                            </Button>
                        </form>
                    </div>
                </div>

                {/* Social Media & Copyright */}
                <div className="border-t border-white/10 pt-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        {/* Social Media Icons */}
                        <div className="flex items-center gap-4">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-secondary flex items-center justify-center transition-all hover:scale-110"
                                    aria-label={social.label}
                                >
                                    <social.icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>

                        {/* Copyright */}
                        <p className="text-gray-400 text-sm text-center md:text-right">
                            © {new Date().getFullYear()} Future Minds United. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
