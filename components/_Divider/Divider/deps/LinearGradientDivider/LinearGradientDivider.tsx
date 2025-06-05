import { cn } from '@/utils/utils'
import React from 'react'


type DividerProps = React.HTMLAttributes<HTMLDivElement>

/**
 * GradientDivider component renders a horizontal gradient divider.
 * It accepts className and other props to customize its appearance.
 *
 * @param {Object} props - The properties passed to the component.
 * @param {string} [props.className] - Additional CSS classes to apply.
 * @returns {JSX.Element} The rendered GradientDivider component.
 */


const GradientDivider: React.FC<DividerProps> = ({ className, ...props }) => {  
  return (
    <div
      className={cn(
        'h-2 w-28 rounded-full bg-gradient-to-r from-blue-500 to-pink-500',
        className
      )}
      {...props}
    />
  )
}

export default GradientDivider