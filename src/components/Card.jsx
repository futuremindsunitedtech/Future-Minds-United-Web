import React from 'react'

const Card = ({
    children,
    className = '',
    hover = true,
    gradient = false,
    ...props
}) => {
    const baseStyles = 'bg-white rounded-xl shadow-md p-6 border border-gray-100'
    const hoverStyles = hover ? 'card-hover' : ''
    const gradientStyles = gradient ? 'bg-gradient-to-br from-primary-50 to-secondary-50' : ''

    return (
        <div
            className={`${baseStyles} ${hoverStyles} ${gradientStyles} ${className}`}
            {...props}
        >
            {children}
        </div>
    )
}

export default Card
