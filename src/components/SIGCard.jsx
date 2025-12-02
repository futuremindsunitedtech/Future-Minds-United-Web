import React from 'react'
import { Calendar, Users, ArrowRight } from 'lucide-react'
import Card from './Card'
import Button from './Button'

const SIGCard = ({ sig }) => {
    const IconComponent = sig.icon

    return (
        <Card className="h-full flex flex-col">
            <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 bg-gradient-hero rounded-lg flex items-center justify-center flex-shrink-0">
                    {IconComponent && <IconComponent className="w-7 h-7 text-white" />}
                </div>
                <div className="flex-1">
                    <h3 className="text-xl font-bold font-heading mb-1">{sig.name}</h3>
                    <p className="text-sm text-gray-500">{sig.category}</p>
                </div>
            </div>

            <p className="text-gray-600 mb-4">{sig.description}</p>

            {sig.goals && (
                <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Focus Areas:</p>
                    <ul className="text-sm text-gray-600 space-y-1">
                        {sig.goals.slice(0, 3).map((goal, index) => (
                            <li key={index} className="flex items-start gap-2">
                                <span className="text-secondary-500 mt-1">•</span>
                                <span>{goal}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <div className="mt-auto space-y-3">
                {sig.meeting && (
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="w-4 h-4" />
                        <span>{sig.meeting}</span>
                    </div>
                )}

                {sig.lead && (
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Users className="w-4 h-4" />
                        <span>Lead: {sig.lead}</span>
                    </div>
                )}

                <Button variant="primary" size="sm" className="w-full">
                    Join This SIG
                    <ArrowRight className="w-4 h-4" />
                </Button>
            </div>
        </Card>
    )
}

export default SIGCard
