import { useState, useEffect, useCallback } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

const images = [
  { src: heroImg, alt: 'Hero image' },
  { src: reactLogo, alt: 'React logo' },
  { src: viteLogo, alt: 'Vite logo' },
]

export default function ImageSlider() {
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % images.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length)
  }, [])

  useEffect(() => {
    if (isPaused) return
    const id = setInterval(next, 3000)
    return () => clearInterval(id)
  }, [isPaused, next])

  return (
    <div
      className="slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="slider-track" style={{ transform: `translateX(-${current * 100}%)` }}>
        {images.map((img, i) => (
          <div className="slider-slide" key={i}>
            <img src={img.src} alt={img.alt} />
          </div>
        ))}
      </div>

      <button className="slider-btn slider-btn--left" onClick={prev}>&#10094;</button>
      <button className="slider-btn slider-btn--right" onClick={next}>&#10095;</button>

      <div className="slider-dots">
        {images.map((_, i) => (
          <span
            key={i}
            className={`slider-dot${i === current ? ' active' : ''}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </div>
  )
}
