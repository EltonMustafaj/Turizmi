import { motion } from 'framer-motion'
import './Hero.css'

function Hero() {
    return (
        <section id="home" className="hero">
            <div className="hero-overlay"></div>

            <div className="hero-content">
                <motion.div
                    className="hero-text"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        Zbulo bukuritë e <span className="gradient-text">Kosovës</span>
                    </motion.h1>

                    <motion.p
                        className="hero-subtitle"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        Destinacionet më të njohura turistike, peizazhe mahnitëse dhe kultura unike
                    </motion.p>

                    <motion.p
                        className="hero-description"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                    >
                        Shijo natyrën e virgjër, eksploro qytetet historike dhe zbulo destinacione që të lënë pa frymë!
                    </motion.p>

                    <motion.button
                        className="btn btn-primary hero-btn"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => document.getElementById('destinacione')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        Eksploro Destinacionet
                    </motion.button>
                </motion.div>
            </div>

            <motion.div
                className="scroll-indicator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{
                    opacity: { delay: 1.5, duration: 0.5 },
                    y: { repeat: Infinity, duration: 1.5 }
                }}
            >
                <div className="scroll-arrow"></div>
            </motion.div>
        </section>
    )
}

export default Hero
