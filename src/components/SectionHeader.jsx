import React from 'react'

const SectionHeader = ({
    title,
    subtitle,
    centered = true,
    className = ''
}) => {
    return (
        <div className={`mb-12 ${centered ? 'text-center' : ''} ${className}`}>
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 gradient-text">
                {title}
            </h2>
            {subtitle && (
                <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                    {subtitle}
                </p>
            )}
        </div>
    )
}

export default SectionHeader
