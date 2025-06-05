import { cn } from '@/utils/utils'
import React from 'react'

const Divider = ({ className, ...props }) => {
  return (
    <div
            className={cn(' h-2 w-28 rounded-full bg-black', className)}
      {...props}
    />
  )
}


export default Divider