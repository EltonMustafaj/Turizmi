import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import './DestinationCard.css'
import DestinationModal from './DestinationModal'

function DestinationCard({ destination }) {
    const [showMap, setShowMap] = useState(false)
    const [showModal, setShowModal] = useState(false)

    return (
        <>
            <motion.div
                className="destination-card glass-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -10 }}
            >
                <div className="card-image-container">
                    <img src={destination.image} alt={destination.name} className="card-image" />
                    <div className="card-overlay"></div>
                    <motion.div
                        className="card-badge"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        {destination.name}
                    </motion.div>
                </div>

                <div className="card-content">
                    <h3>{destination.title}</h3>
                    <p className="card-description">{destination.description}</p>

                    <div className="card-highlights">
                        {destination.highlights.map((highlight, index) => (
                            <motion.span
                                key={index}
                                className="highlight-badge"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 * index }}
                            >
                                ✨ {highlight}
                            </motion.span>
                        ))}
                    </div>

                    <motion.button
                        className="btn btn-primary card-btn"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowModal(true)}
                    >
                        Mëso Më Shumë
                    </motion.button>
                </div>
            </motion.div>

            <DestinationModal
                destination={destination}
                isOpen={showModal}
                onClose={() => setShowModal(false)}
            />
        </>
    )
}

export default DestinationCard
