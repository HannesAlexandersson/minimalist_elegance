import Divider from '@/components/Divider/Divider'
import Typography from '@/components/Typography/Typography'
import Skeleton from '@/components/Skeleton/Skeleton'
import { cva } from 'class-variance-authority'
import { cn } from '@/utils/utils'
import { PageTitleProps } from './PageTitle.types'

const title = cva('flex flex-col gap-4 break-words py-20', {
  variants: {
    variant: {
      light: 'text-white',
      dark: 'text-black',
    },
  },
  defaultVariants: {
    variant: 'dark',
  },
})

const PageTitle = ({ children, className, variant = 'dark', ...props }: PageTitleProps) => {
  return (
    <Typography
      variant='h1'
      className={cn(title({ variant, className }))}
      {...props}
    >
      {children}
      <Divider className={cn({ 'bg-white': variant === 'light' })} />
    </Typography>
  )
}

export const PageTitleSkeleton = ({ dark = false }) => {
  return <Skeleton className={'my-32 h-20'} dark={dark} />
}

export default PageTitle