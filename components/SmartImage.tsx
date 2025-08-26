'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface SmartImageProps {
  src: string
  alt: string
  priority?: boolean
  className?: string
  objectFit?: 'cover' | 'contain' | 'fill'
  placeholder?: 'blur' | 'empty'
  quality?: number
  sizes?: string
  fallback?: string
}

const SmartImage = ({
  src,
  alt,
  priority = false,
  className = '',
  objectFit = 'cover',
  placeholder = 'blur',
  quality = 85,
  sizes = '100vw',
  fallback = '/images/placeholder.jpg'
}: SmartImageProps) => {
  const [imgSrc, setImgSrc] = useState(src)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  // Générer un placeholder blur base64
  const blurDataURL = `data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8ZGVmcz4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZ3JhZCIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiM2NjdlZWE7c3RvcC1vcGFjaXR5OjAuMiIgLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojZjA5M2ZiO3N0b3Atb3BhY2l0eTowLjIiIC8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogIDwvZGVmcz4KICA8cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0idXJsKCNncmFkKSIvPgo8L3N2Zz4=`

  useEffect(() => {
    // Vérifier si l'image existe
    const img = new window.Image()
    img.src = src
    img.onload = () => {
      setIsLoading(false)
      setHasError(false)
    }
    img.onerror = () => {
      setImgSrc(fallback)
      setIsLoading(false)
      setHasError(true)
    }
  }, [src, fallback])

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-pink-100 animate-pulse" />
      )}
      
      <motion.div
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: isLoading ? 0 : 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full h-full"
      >
        <Image
          src={imgSrc}
          alt={alt}
          fill
          priority={priority}
          className={`object-${objectFit}`}
          quality={quality}
          sizes={sizes}
          placeholder={placeholder}
          blurDataURL={blurDataURL}
          onLoad={() => setIsLoading(false)}
        />
      </motion.div>

      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50">
          <div className="text-center p-4">
            <span className="text-6xl">🐻</span>
            <p className="mt-2 text-gray-600">{alt}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default SmartImage