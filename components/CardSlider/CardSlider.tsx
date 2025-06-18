'use client'

import { cn } from '@/utils/utils'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'
import FeatureCard from '../Card/FeatureCard/FeatureCard'
import { CardSliderProps } from './CardSlider.types'

const CardSlider = ({ cardData, ...classNames }: CardSliderProps) => {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return
    const { scrollLeft, clientWidth } = scrollRef.current
    const scrollAmount = direction === 'left' ? -clientWidth : clientWidth
    scrollRef.current.scrollTo({
      left: scrollLeft + scrollAmount,
      behavior: 'smooth',
    })
  }

  return (
    <div className={cn(`relative w-full`, classNames)}>
      {/* Arrow Buttons */}
      <button
        onClick={() => scroll('left')}
        className='absolute top-1/2 left-2 z-10 -translate-y-1/2 rounded-full bg-white p-2 shadow-md'
      >
        <ChevronLeft />
      </button>
      <button
        onClick={() => scroll('right')}
        className='absolute top-1/2 right-2 z-10 -translate-y-1/2 rounded-full bg-white p-2 shadow-md'
      >
        <ChevronRight />
      </button>

      {/* Scrollable Card Track */}
      <motion.div
        ref={scrollRef}
        className='no-scrollbar flex w-full gap-4 overflow-x-auto px-10 py-6'
        whileTap={{ cursor: 'grabbing' }}
      >
        {cardData.map(card => (
          <motion.div key={card.sys.id} className='shrink-0'>
            <FeatureCard
              cardTitle={card.cardTitle}
              cardText={card.cardText}
              nameOfIcon={card.nameOfIcon}
              order={card.order}
              sys={card.sys}
              className='xs:w-[250px] min-h-[300px] w-full max-w-[442px]'
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default CardSlider
