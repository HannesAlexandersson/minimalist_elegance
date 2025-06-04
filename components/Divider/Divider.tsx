import React from 'react'
import { cn } from '@/utils/utils'

const Divider = ({ className, ...props}: DividerProps,  ) => {
  return (
    <div
      className={cn(' h-2 w-28 rounded-full bg-black', className)}
      {...props}
    />
  )
}

interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string
}
export default Divider