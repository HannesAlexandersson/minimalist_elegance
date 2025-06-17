'use client'

import { fadeIn, textVariant } from '@/lib/motion'
import { styles } from '@/utils/styles'
import { ContentfulLivePreview } from '@contentful/live-preview'
import { documentToReactComponents } from '@contentful/rich-text-react-renderer'
import { motion } from 'framer-motion'
import Image from 'next/image'
import React from 'react'
import { richTextOptions } from '../RichTextOptions/RichTextOptions'
import { StoryBoardProps } from './StoryBoard.types'

const StoryBoard: React.FC<StoryBoardProps> = ({ textsections }) => {
  return (
    <div className='grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center'>
      <div>
        <motion.div variants={textVariant(0.5)}>
          <p className={`${styles.sectionSubText}`}>
            {textsections.sectionHeadText}
          </p>
          <h2 className={`${styles.sectionHeadText}`}>
            {textsections.sectionSubText}
          </h2>
        </motion.div>

        <motion.hgroup
          variants={fadeIn('', '', 0.1, 1)}
          className='text-secondary mt-4 max-w-3xl text-[17px] leading-[30px]'
          {...ContentfulLivePreview.getProps({
            entryId: textsections?.sys?.id ?? '',
            fieldId: 'paragraph',
            locale: 'sv-SE',
          })}
        >
          {documentToReactComponents(textsections.text, richTextOptions)}
        </motion.hgroup>
      </div>
      <div className='frostedCard flex h-full w-auto justify-center rounded-lg'>
        <Image
          src={textsections.image?.url || ''}
          alt={textsections.image?.description || 'Story Image'}
          width={400}
          height={200}
          className='rounded-lg object-contain'
          {...ContentfulLivePreview.getProps({
            assetId: textsections?.image?.sys?.id ?? '',
            fieldId: 'asset',
            locale: 'sv-SE',
          })}
        />
      </div>
    </div>
  )
}

export default StoryBoard
