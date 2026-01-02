import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

const galleryImages = [
  'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300&h=400&fit=crop',
  'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=300&h=400&fit=crop',
  'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=300&h=400&fit=crop',
  'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=300&h=400&fit=crop',
  'https://images.unsplash.com/photo-1496024840928-4c417adf211d?w=300&h=400&fit=crop',
  'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=300&h=400&fit=crop',
]

function GalleryImage({ src, index, scrollYProgress }: { src: string; index: number; scrollYProgress: any }) {
  const yOffset = useTransform(
    scrollYProgress,
    [0, 1],
    [index % 2 === 0 ? 50 : -50, index % 2 === 0 ? -50 : 50]
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      style={{ y: yOffset }}
      whileHover={{ scale: 1.05 }}
      className="flex-none w-44 h-60 rounded-2xl overflow-hidden shadow-lg shadow-black/10 max-md:w-36 max-md:h-44 max-sm:w-30 max-sm:h-40 cursor-pointer"
    >
      <img
        src={src}
        alt={`Gallery image ${index + 1}`}
        className="w-full h-full object-cover transition-all duration-500"
      />
    </motion.div>
  )
}

export default function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  return (
    <section ref={containerRef} className="py-15 px-6 pb-20 overflow-hidden">
      <div className="flex gap-5 justify-center flex-wrap max-w-7xl mx-auto">
        {galleryImages.map((src, index) => (
          <GalleryImage
            key={index}
            src={src}
            index={index}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  )
}
