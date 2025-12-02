import React from 'react'
import { Linkedin } from 'lucide-react'
import Card from './Card'

const TeamMemberCard = ({ member }) => {
    return (
        <Card className="text-center">
            <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-hero flex items-center justify-center text-white text-4xl font-bold overflow-hidden">
                {member.photo ? (
                    <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
                ) : (
                    member.name.charAt(0)
                )}
            </div>

            <h3 className="text-xl font-bold font-heading mb-1">{member.name}</h3>
            <p className="text-primary-600 font-medium mb-3">{member.role}</p>

            {member.bio && (
                <p className="text-gray-600 text-sm mb-4">{member.bio}</p>
            )}

            {member.responsibilities && (
                <div className="text-left mb-4">
                    <p className="text-xs font-semibold text-gray-700 mb-2">Key Responsibilities:</p>
                    <ul className="text-xs text-gray-600 space-y-1">
                        {member.responsibilities.map((resp, index) => (
                            <li key={index} className="flex items-start gap-2">
                                <span className="text-secondary-500 mt-1">•</span>
                                <span>{resp}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {member.linkedin && (
                <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 transition-colors"
                >
                    <Linkedin className="w-5 h-5" />
                    <span className="text-sm font-medium">Connect</span>
                </a>
            )}
        </Card>
    )
}

export default TeamMemberCard
