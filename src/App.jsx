import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Pages
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import TeamPage from './pages/TeamPage'
import SIGsPage from './pages/SIGsPage'
import ProjectsPage from './pages/ProjectsPage'
import ResourcesPage from './pages/ResourcesPage'
import JoinPage from './pages/JoinPage'
import EventsPage from './pages/EventsPage'
import RecognitionPage from './pages/RecognitionPage'
import CollaborationsPage from './pages/CollaborationsPage'
import SponsorsPage from './pages/SponsorsPage'
import BlogPage from './pages/BlogPage'
import ContactPage from './pages/ContactPage'

function App() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-grow">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/team" element={<TeamPage />} />
                    <Route path="/sigs" element={<SIGsPage />} />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/resources" element={<ResourcesPage />} />
                    <Route path="/join" element={<JoinPage />} />
                    <Route path="/events" element={<EventsPage />} />
                    <Route path="/recognition" element={<RecognitionPage />} />
                    <Route path="/collaborations" element={<CollaborationsPage />} />
                    <Route path="/sponsors" element={<SponsorsPage />} />
                    <Route path="/blog" element={<BlogPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                </Routes>
            </main>

            <Footer />
        </div>
    )
}

export default App
