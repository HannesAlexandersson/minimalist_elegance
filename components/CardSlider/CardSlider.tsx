'use client'

import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'
import ServiceCard from '../ServiceCard/ServiceCard'
import { ServiceCardProps } from '../ServiceCard/ServiceCard.types'
import { CardSliderProps } from './CardSlider.types'

interface CardSliderProps {
  cards: ServiceCardProps[]
}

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
    <div className='relative w-full'>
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
        {cards.map((card, i) => (
          <motion.div key={i} className='shrink-0'>
            <ServiceCard {...card} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default CardSlider
