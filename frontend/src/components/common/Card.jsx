// src/components/common/Card.jsx

const Card = ({ 
  children, 
  className = '',
  padding = 'md',
  hover = false,
  onClick
}) => {
  const paddingClasses = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6'
  }
  
  const hoverClass = hover ? 'hover:shadow-card-hover transition-shadow duration-200 cursor-pointer' : ''
  
  return (
    <div 
      className={`card ${paddingClasses[padding]} ${hoverClass} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

export default Card