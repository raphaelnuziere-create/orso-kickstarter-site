// Utilitaire pour optimiser et gérer les images intelligemment

interface ImageConfig {
  hero: {
    desktop: { width: 1920, height: 1080 }
    mobile: { width: 768, height: 1024 }
  }
  product: {
    main: { width: 800, height: 800 }
    thumbnail: { width: 400, height: 400 }
  }
  team: {
    portrait: { width: 400, height: 500 }
  }
  scene: {
    wide: { width: 1200, height: 600 }
    square: { width: 600, height: 600 }
  }
}

export const imageConfig: ImageConfig = {
  hero: {
    desktop: { width: 1920, height: 1080 },
    mobile: { width: 768, height: 1024 }
  },
  product: {
    main: { width: 800, height: 800 },
    thumbnail: { width: 400, height: 400 }
  },
  team: {
    portrait: { width: 400, height: 500 }
  },
  scene: {
    wide: { width: 1200, height: 600 },
    square: { width: 600, height: 600 }
  }
}

// Mapper les images aux sections appropriées
export const imageMapping = {
  hero: [
    'orso-hero.jpg',
    'orso-3d-main.jpg',
    'peluche-hero.jpg'
  ],
  problem: [
    'child-tablet.jpg',
    'tired-parent.jpg',
    'family-distance.jpg'
  ],
  solution: [
    'orso-features.jpg',
    'app-mockup.jpg',
    'happy-child.jpg'
  ],
  demo: [
    'app-screen-1.jpg',
    'app-screen-2.jpg',
    'app-screen-3.jpg'
  ],
  testimonials: [
    'family-1.jpg',
    'family-2.jpg',
    'family-3.jpg'
  ],
  team: [
    'team-marie.jpg',
    'team-thomas.jpg',
    'team-sophie.jpg'
  ],
  scenes: [
    'bedroom-scene.jpg',
    'living-room.jpg',
    'grandparents.jpg'
  ]
}

// Déterminer la meilleure image pour chaque emplacement
export const selectBestImage = (section: string, images: string[]): string => {
  const sectionImages = imageMapping[section as keyof typeof imageMapping] || []
  
  // Chercher une correspondance
  for (const img of sectionImages) {
    if (images.includes(img)) {
      return `/images/${img}`
    }
  }
  
  // Fallback générique par section
  const fallbacks: Record<string, string> = {
    hero: '🐻',
    problem: '😔',
    solution: '✨',
    demo: '📱',
    team: '👥',
    scenes: '🏠'
  }
  
  return fallbacks[section] || '🐻'
}

// Optimiser les images pour le web
export const getOptimizedImageUrl = (
  src: string,
  width?: number,
  quality: number = 85
): string => {
  // Si c'est déjà une URL optimisée ou un emoji, retourner tel quel
  if (src.startsWith('http') || src.length <= 2) {
    return src
  }
  
  // Pour Next.js Image Optimization API
  const params = new URLSearchParams({
    url: src,
    w: width?.toString() || 'auto',
    q: quality.toString()
  })
  
  return `/_next/image?${params.toString()}`
}

// Générer les srcset pour responsive
export const generateSrcSet = (src: string): string => {
  const widths = [640, 768, 1024, 1280, 1536, 1920]
  return widths
    .map(w => `${getOptimizedImageUrl(src, w)} ${w}w`)
    .join(', ')
}

// Déterminer les tailles pour responsive
export const getSizes = (type: 'full' | 'half' | 'third' | 'hero'): string => {
  const sizesMap = {
    full: '100vw',
    half: '(min-width: 768px) 50vw, 100vw',
    third: '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw',
    hero: '(min-width: 1536px) 1536px, 100vw'
  }
  return sizesMap[type]
}

// Analyser et suggérer le meilleur crop
export const suggestCrop = (
  aspectRatio: number,
  targetRatio: number
): 'center' | 'top' | 'bottom' => {
  if (Math.abs(aspectRatio - targetRatio) < 0.1) {
    return 'center'
  }
  // Si l'image est plus haute, crop le bas (garde le haut avec les visages)
  if (aspectRatio < targetRatio) {
    return 'top'
  }
  // Si l'image est plus large, centre
  return 'center'
}