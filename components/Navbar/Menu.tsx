'use client'

import Image from 'next/image'
import Link from 'next/link'
import Button from '@/components/Button/Button'
import { useContext, useState } from 'react'
import useEventListener from '@/hooks/useEventListener'
import { cn, isBrowser } from '@/utils/utils'
import { MenuContext } from '@/context/MenuProvider'


const Menu = ({ withBg = true, variant = 'light' }) => {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error('Menu must be used within a MenuContextProvider');
  }
  
  const { showMenu, toggle } = context;
  const [isNavDown, setIsNavDown] = useState(true)
  const [scrollPos, setScrollPos] = useState(0)

  
  const isNavBellow = () => {
    if (!isBrowser()) return false

    return isNavDown && scrollPos > window.innerHeight / 3
  }

  const handleKeyDown = (ev: KeyboardEvent) => {
    if (ev.key === 'Escape' && showMenu) {
      ev.preventDefault()
      toggle(false)
    }
  }

  const handleScroll = () => {
    const { scrollY } = window
    const isScrollingDown = scrollY > scrollPos
    const isScrollingUp = scrollY < scrollPos
    const isPastThreshold = Math.abs(scrollY - scrollPos) > 5
    const isPastScreenThird = scrollPos > window.innerHeight / 3 - 50

    if (isNavDown && isPastScreenThird && isScrollingDown && isPastThreshold) {
      setIsNavDown(false)
      if (showMenu) toggle(false)
    }

    if (isScrollingUp && isPastThreshold && !isNavDown) {
      setIsNavDown(true)
    }

    setScrollPos(scrollY)
  }

  const handleToggle = () => {
    if (!isNavDown) return
    toggle(!showMenu)
  }

  useEventListener<KeyboardEvent>({
    event: 'keydown',
    callback: handleKeyDown
  });
  
  useEventListener({
    event: 'scroll',
    callback: handleScroll
  });

  return (
    <>
      <nav
        className={cn(
          'fixed inset-0 z-30 flex h-20 select-none items-center justify-between overflow-y-visible bg-transparent px-6 text-white transition-all duration-300 xl:px-16',
          { 'opacity-0': !isNavDown },
          { 'bg-white shadow-bottom': withBg || isNavBellow() },
          { 'bg-black': variant === 'dark' },
        )}
      >
        <Link href={'/'}>
        {/* Add navbar logo to /public/logos/filename */}
          { variant === 'dark' ? (
            <Image
              src={'/logos/placeHolderLogo.png'}
              alt='corporate logo'
              width={200 / 1.1}
              height={36 / 1.1}
              className='max-w-[130px] md:max-w-none'
            />
          ) : (
            <Image
              src={'/logos/placeHolderLogo.png'}
              alt='corporate logo'
              width={200 / 1.1}
              height={36 / 1.1}
              className='max-w-[130px] md:max-w-none'
            />
          )}
        </Link>
        <div className='flex gap-4'>
          <Link href={'/'}>Hem</Link>
          <Link href={'/tjanster'}>Tjänster</Link>
          <Link href={'/kontakt'}>Om oss</Link>
          <Link href={'/kontakt'}>Kontakt</Link>
          
        </div>
      </nav>
      {/* on mobile show hamburger menu */}
      <Button
        onClick={handleToggle}
        className={cn(
          'fixed right-6 top-10 z-50 flex h-10 w-10 -translate-y-1/2 flex-col items-center justify-center gap-1 p-0 transition-opacity duration-300 hover:bg-black xl:right-16',
          { 'bg-transparent hover:bg-transparent': !withBg && !isNavBellow() },
          { 'cursor-default opacity-0': !isNavDown },
        )}
        disabled={!isNavDown}
        variant={'primary'}
        aria-label='Open navigation menu'
      >
        <div className={cn('hamburger-line', { 'line-1': showMenu })} />
        <div className={cn('hamburger-line', { 'line-2': showMenu })} />
        <div className={cn('hamburger-line', { 'line-3': showMenu })} />
      </Button>
    </>
  )
}

export default Menu