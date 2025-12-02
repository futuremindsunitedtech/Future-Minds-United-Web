import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Rocket } from 'lucide-react'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const location = useLocation()

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Team', path: '/team' },
        { name: 'SIGs', path: '/sigs' },
        { name: 'Projects', path: '/projects' },
        { name: 'Resources', path: '/resources' },
        { name: 'Events', path: '/events' },
        { name: 'Recognition', path: '/recognition' },
        { name: 'Blog', path: '/blog' },
        { name: 'Contact', path: '/contact' },
    ]

    const isActive = (path) => location.pathname === path

    return (
        <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md">
            <div className="container-custom">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Rocket className="w-7 h-7 text-white" />
                        </div>
                        <div className="hidden md:block">
                            <h1 className="text-xl font-bold font-heading gradient-text">
                                Future Minds United
                            </h1>
                            <p className="text-xs text-gray-500">Empowering Young Tech Minds</p>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`px-4 py-2 rounded-lg font-medium transition-all ${isActive(link.path)
                                    ? 'bg-gradient-primary text-white'
                                    : 'text-gray-700 hover:bg-primary-50 hover:text-primary-600'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link to="/join">
                            <button className="ml-4 btn btn-primary">
                                Join Us
                            </button>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                    <div className="lg:hidden py-4 border-t animate-slide-down">
                        <div className="flex flex-col gap-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={`px-4 py-3 rounded-lg font-medium transition-all ${isActive(link.path)
                                        ? 'bg-gradient-primary text-white'
                                        : 'text-gray-700 hover:bg-primary-50'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link to="/join" onClick={() => setIsOpen(false)}>
                                <button className="w-full btn btn-primary mt-2">
                                    Join Us
                                </button>
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    )
}

export default Navbar
