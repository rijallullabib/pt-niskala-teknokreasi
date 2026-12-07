import { Fragment, useRef } from 'react'
import { useInView } from '../hooks/useInView'

/**
 * Reveal judul kata-per-kata. Kata yang diawali "*" dirender dengan gradien emas.
 */
export default function SplitText({ text, as: Tag = 'h2', className = '', ...rest }) {
  const ref = useRef(null)
  const inView = useInView(ref)
  const words = text.split(' ')

  return (
    <Tag
      ref={ref}
      className={`${className} split ${inView ? 'in' : ''}`.trim()}
      {...rest}
    >
      {words.map((word, i) => {
        const gold = word.startsWith('*')
        const serif = word.startsWith('~')
        const clean = word.replace(/[*~]/g, '')
        const cls = [gold ? 'g' : '', serif ? 'serif' : ''].filter(Boolean).join(' ')
        return (
          <Fragment key={`${clean}-${i}`}>
            <span className={`wd ${serif ? 'wd-serif' : ''}`}>
              <span className={cls} style={{ '--i': i }}>
                {clean}
              </span>
            </span>
            {i < words.length - 1 ? ' ' : null}
          </Fragment>
        )
      })}
    </Tag>
  )
}
