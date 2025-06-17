'use client'

import { styles } from '@/utils/styles'
import { cn } from '@/utils/utils'
import emailjs from '@emailjs/browser'
import { motion, Variants } from 'framer-motion'
import { ChangeEvent, FormEvent, useRef, useState } from 'react'
import { ContactFormData, FormDataProps } from './ContactForm.types'

const ContactForm = ({ formData, classNames, ...props }: FormDataProps) => {
  const [form, setForm] = useState<ContactFormData>(formData)
  const formRef = useRef<HTMLFormElement | null>(null) // Typing the formRef as HTMLFormElement
  const [loading, setLoading] = useState<boolean>(false)

  // ChangeEvent type for input elements
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  // FormEvent type for the form submit handler
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)

    emailjs
      .send(
        'service_iyvsum5',
        'template_g6rvddl',
        {
          from_name: form.receiverName,
          to_name: form.receiverName,
          from_email: form.email,
          to_email: form.receiverEmail,
          message: form.message,
        },
        'rw10AKJ01-JXkX7AO',
      )
      .then(
        () => {
          setLoading(false)
          alert(`${form.feedback}`)

          setForm(formData) // Reset form to initial state
        },
        error => {
          console.log(error.text)
          setLoading(false)
          alert('An error occurred. Please try again later.')
        },
      )
  }

  const slideIn = (
    direction: string,
    type: string,
    delay: number,
    duration: number,
  ): Variants => ({
    hidden: {
      x: direction === 'left' ? '-100%' : '100%',
      opacity: 0,
      transition: {
        type: type,
        delay: delay,
        duration: duration,
        ease: 'easeOut',
      },
    },
    show: {
      x: 0,
      opacity: 1,
      transition: {
        type: type,
        delay: delay,
        duration: duration,
        ease: 'easeOut',
      },
    },
  })

  return (
    <div
      className={cn(
        `flex w-full flex-col-reverse gap-10 xl:mt-24 xl:flex-row ${classNames}`,
        { props },
      )}
    >
      <motion.div
        variants={slideIn('left', 'tween', 0.2, 1)}
        className='bg-accent-300 flex-[0.75] rounded-2xl p-8'
      >
        <p className={`${styles.sectionSubText} 'font-bebas'`}>
          {formData.formTitle}
        </p>
        <h3 className={`${styles.sectionHeadText} 'font-bebas'`}>
          {formData.subTitle}
        </h3>
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className='mt-12 flex flex-col gap-8'
        >
          <label className='flex flex-col'>
            <span className='mb-4 font-medium text-white'>{formData.from}</span>
            <input
              type='text'
              name='from'
              value={form.from}
              onChange={handleChange}
              placeholder='Skriv ditt namn'
              className='bg-primaryText placeholder:text-secondary rounded-lg border-none px-6 py-4 font-medium text-white outline-none'
            />
          </label>
          <label className='flex flex-col'>
            <span className='mb-4 font-medium text-white'>
              {formData.email}
            </span>
            <input
              type='email'
              name='email'
              value={form.email}
              onChange={handleChange}
              placeholder='Skriv din email'
              className='bg-primaryText placeholder:text-secondary rounded-lg border-none px-6 py-4 font-medium text-white outline-none'
            />
          </label>
          <label className='flex flex-col'>
            <span className='mb-4 font-medium text-white'>
              {formData.message}
            </span>
            <textarea
              rows={7}
              name='message'
              value={form.message}
              onChange={handleChange}
              placeholder='Vad vill du säga?'
              className='bg-primaryText placeholder:text-secondary rounded-lg border-none px-6 py-4 font-medium text-white outline-none'
            />
          </label>
          <button
            type='submit'
            className='bg-primaryText shadow-primary w-fit rounded-xl px-8 py-3 font-bold text-white shadow-md outline-none hover:bg-[#352975] hover:shadow-lg'
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </motion.div>
    </div>
  )
}

export default ContactForm
