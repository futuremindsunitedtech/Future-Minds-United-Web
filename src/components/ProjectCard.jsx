import React from 'react'
import { Github, ExternalLink } from 'lucide-react'
import Card from './Card'
import Button from './Button'

const ProjectCard = ({ project }) => {
    return (
        <Card className="h-full flex flex-col">
            <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-bold font-heading">{project.title}</h3>
                {project.status && (
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${project.status === 'Active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}>
                        {project.status}
                    </span>
                )}
            </div>

            <p className="text-gray-600 mb-4 flex-grow">{project.description}</p>

            {/* Tech Stack */}
            {project.techStack && (
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.map((tech, index) => (
                        <span
                            key={index}
                            className="px-2 py-1 bg-primary-50 text-primary-700 rounded text-xs font-medium"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            )}

            {/* Links */}
            <div className="flex gap-2">
                {project.github && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => window.open(project.github, '_blank')}
                    >
                        <Github className="w-4 h-4" />
                        GitHub
                    </Button>
                )}
                {project.demo && (
                    <Button
                        variant="secondary"
                        size="sm"
                        className="flex-1"
                        onClick={() => window.open(project.demo, '_blank')}
                    >
                        <ExternalLink className="w-4 h-4" />
                        Demo
                    </Button>
                )}
            </div>
        </Card>
    )
}

export default ProjectCard
