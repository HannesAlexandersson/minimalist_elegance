'use client'

import { BulletProps } from '@/app/about/about.types'
import { richTextOptions } from '@/components/RichTextOptions/RichTextOptions'
import { textVariant } from '@/lib/motion'
import { documentToReactComponents } from '@contentful/rich-text-react-renderer'
import { Document } from '@contentful/rich-text-types'
import { motion } from 'framer-motion'
import Image from 'next/image'
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from 'react-vertical-timeline-component'
import 'react-vertical-timeline-component/style.min.css'

interface Experience {
  title: string
  company_name: string
  date: string
  icon: string
  iconBg: string
  points: Document
}

const ExperienceCard: React.FC<Experience> = ({
  title,
  company_name,
  date,
  icon,
  iconBg,
  points,
}) => (
  <VerticalTimelineElement
    visible={true}
    contentStyle={{ background: '#1d1836', color: '#fff' }} // Customize background color
    contentArrowStyle={{ borderRight: '7px solid  #232631' }} // Customize arrow color
    date={date}
    iconStyle={{ background: iconBg }}
    icon={
      <div className='flex h-full w-full items-center justify-center'>
        <Image
          src={icon}
          alt={company_name}
          width={100}
          height={100}
          className='h-[60%] w-[60%] object-contain'
        />
      </div>
    }
  >
    <div>
      <h3 className='text-[24px] font-bold text-white'>{title}</h3>
      <p
        style={{ margin: 0 }}
        className='text-secondary text-[16px] font-semibold'
      >
        {company_name}
      </p>
    </div>

    <div className='mt-5 ml-5'>
      {documentToReactComponents(points, richTextOptions)}
    </div>
  </VerticalTimelineElement>
)

const Experience = ({ bullets }: { bullets: BulletProps[] }) => {
  const experiences = bullets.map(bullet => ({
    title: bullet.title,
    company_name: bullet.subTitle,
    date: bullet.dates,
    icon: bullet.sectionIcon.url,
    iconBg: '#232631', // customize this based on customer preferences and spefications
    points: bullet.points.json,
  }))
  return (
    <>
      <motion.div variants={textVariant(0.5)}>
        <p className='sectionSubText'>Roadmap över</p>
        <h2 className='sectionHeadText'>Vår historia</h2>
      </motion.div>

      <div className='mt-20 flex flex-col'>
        <VerticalTimeline>
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={index}
              title={experience.title}
              company_name={experience.company_name}
              date={experience.date ?? ''}
              icon={experience.icon}
              iconBg={experience.iconBg}
              points={experience.points}
            />
          ))}
        </VerticalTimeline>
      </div>
    </>
  )
}

export default Experience
