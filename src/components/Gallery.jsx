import { motion } from 'framer-motion'
import { useState } from 'react'
import './Gallery.css'

function Gallery() {
    const [filter, setFilter] = useState('all')
    const [lightboxImage, setLightboxImage] = useState(null)

    const images = [
        { id: 1, src: '/images/rugova-canyon.jpg', category: 'male', title: 'Rugova Canyon' },
        { id: 2, src: '/images/rugova-waterfall.jpg', category: 'ujëvara', title: 'Ujëvara Rugovës' },
        { id: 3, src: '/images/brezovica-ski.jpg', category: 'dimër', title: 'Brezovica Ski' },
        { id: 4, src: '/images/brezovica-mountain.jpg', category: 'male', title: 'Malet e Sharrit' },
        { id: 5, src: '/images/mirusha-waterfalls.jpg', category: 'ujëvara', title: 'Ujëvarat e Mirushës' },
        { id: 6, src: '/images/mirusha-nature.jpg', category: 'male', title: 'Parku Natyror Mirusha' },
        { id: 7, src: '/images/peja-city.jpg', category: 'qytete', title: 'Qendra e Pejës' },
        { id: 8, src: '/images/peja-monastery.jpg', category: 'qytete', title: 'Manastiri i Pejës' },
        { id: 9, src: '/images/prizren-castle.jpg', category: 'qytete', title: 'Kalaja e Prizrenit' },
        { id: 10, src: '/images/prizren-bridge.jpg', category: 'qytete', title: 'Ura e Prizrenit' },
    ]

    const filteredImages = filter === 'all'
        ? images
        : images.filter(img => img.category === filter)

    const filters = [
        { id: 'all', label: 'Të gjitha' },
        { id: 'male', label: 'Male' },
        { id: 'ujëvara', label: 'Ujëvara' },
        { id: 'qytete', label: 'Qytete Historike' },
        { id: 'dimër', label: 'Sporte Dimërore' },
    ]

    return (
        <section id="galeri" className="section gallery-section">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Galeria Fotografike
                </motion.h2>

                <motion.div
                    className="filter-buttons"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    {filters.map((f) => (
                        <motion.button
                            key={f.id}
                            className={`filter-btn ${filter === f.id ? 'active' : ''}`}
                            onClick={() => setFilter(f.id)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {f.label}
                        </motion.button>
                    ))}
                </motion.div>

                <div className="gallery-grid">
                    {filteredImages.map((image, index) => (
                        <motion.div
                            key={image.id}
                            className="gallery-item glass-card"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                            onClick={() => setLightboxImage(image)}
                        >
                            <img src={image.src} alt={image.title} />
                            <div className="gallery-overlay">
                                <h4>{image.title}</h4>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {lightboxImage && (
                    <motion.div
                        className="lightbox"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setLightboxImage(null)}
                    >
                        <motion.div
                            className="lightbox-content"
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.8 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img src={lightboxImage.src} alt={lightboxImage.title} />
                            <h3>{lightboxImage.title}</h3>
                            <button className="close-btn" onClick={() => setLightboxImage(null)}>✕</button>
                        </motion.div>
                    </motion.div>
                )}
            </div>
        </section>
    )
}

export default Gallery
