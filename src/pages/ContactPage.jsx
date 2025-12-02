import React, { useState } from 'react'
import { Mail, MapPin, Clock, Send } from 'lucide-react'
import { Instagram, Linkedin, Twitter, Youtube, Github } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    })

    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(true)
        setTimeout(() => {
            setSubmitted(false)
            setFormData({ name: '', email: '', subject: '', message: '' })
        }, 3000)
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const socialLinks = [
        { icon: Instagram, url: 'https://instagram.com', label: 'Instagram', color: 'hover:bg-pink-500' },
        { icon: Linkedin, url: 'https://linkedin.com', label: 'LinkedIn', color: 'hover:bg-blue-600' },
        { icon: Twitter, url: 'https://twitter.com', label: 'Twitter', color: 'hover:bg-sky-500' },
        { icon: Youtube, url: 'https://youtube.com', label: 'YouTube', color: 'hover:bg-red-600' },
        { icon: Github, url: 'https://github.com', label: 'GitHub', color: 'hover:bg-gray-800' },
    ]

    return (
        <div>
            {/* Hero */}
            <section className="section-padding bg-gradient-hero text-white">
                <div className="container-custom text-center">
                    <Mail className="w-16 h-16 mx-auto mb-6 opacity-90" />
                    <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">Get in Touch</h1>
                    <p className="text-xl text-white/90 max-w-3xl mx-auto">
                        Have questions or want to collaborate? We'd love to hear from you!
                    </p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div>
                            <SectionHeader
                                title="Send Us a Message"
                                subtitle="Fill out the form and we'll get back to you soon"
                                centered={false}
                            />

                            <Card>
                                {submitted ? (
                                    <div className="text-center py-12">
                                        <Send className="w-16 h-16 mx-auto mb-4 text-secondary-500" />
                                        <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                                        <p className="text-gray-600">We'll respond within 24-48 hours.</p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <Input
                                            label="Your Name"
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

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Subject <span className="text-red-500">*</span>
                                            </label>
                                            <select
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                                required
                                            >
                                                <option value="">Select a subject</option>
                                                <option value="general">General Inquiry</option>
                                                <option value="partnership">Partnership</option>
                                                <option value="sponsorship">Sponsorship</option>
                                                <option value="support">Technical Support</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Message <span className="text-red-500">*</span>
                                            </label>
                                            <textarea
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                                rows="6"
                                                required
                                            ></textarea>
                                        </div>

                                        <Button type="submit" variant="primary" size="lg" className="w-full">
                                            Send Message
                                            <Send className="w-5 h-5" />
                                        </Button>
                                    </form>
                                )}
                            </Card>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <SectionHeader
                                title="Contact Information"
                                subtitle="Other ways to reach us"
                                centered={false}
                            />

                            <div className="space-y-6">
                                <Card>
                                    <div className="flex items-start gap-4">
                                        <Mail className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-bold mb-1">Email</h3>
                                            <a href="mailto:info@futuremindsunited.org" className="text-primary-600 hover:underline">
                                                info@futuremindsunited.org
                                            </a>
                                        </div>
                                    </div>
                                </Card>

                                <Card>
                                    <div className="flex items-start gap-4">
                                        <MapPin className="w-6 h-6 text-secondary-600 flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-bold mb-1">Location</h3>
                                            <p className="text-gray-600">Global - Online Community</p>
                                        </div>
                                    </div>
                                </Card>

                                <Card>
                                    <div className="flex items-start gap-4">
                                        <Clock className="w-6 h-6 text-accent-600 flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-bold mb-1">Response Time</h3>
                                            <p className="text-gray-600">Within 24-48 hours</p>
                                        </div>
                                    </div>
                                </Card>

                                {/* Social Media */}
                                <Card>
                                    <h3 className="font-bold mb-4">Connect With Us</h3>
                                    <div className="flex gap-4">
                                        {socialLinks.map((social) => (
                                            <a
                                                key={social.label}
                                                href={social.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`w-12 h-12 rounded-full bg-gray-100 ${social.color} hover:text-white flex items-center justify-center transition-all hover:scale-110`}
                                                aria-label={social.label}
                                            >
                                                <social.icon className="w-6 h-6" />
                                            </a>
                                        ))}
                                    </div>
                                </Card>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default ContactPage
