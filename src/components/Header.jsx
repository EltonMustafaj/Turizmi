import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import './Header.css'

function Header() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const scrollToSection = (id) => {
        const element = document.getElementById(id)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
            setIsMobileMenuOpen(false)
        }
    }

    return (
        <motion.header
            className={`header ${isScrolled ? 'scrolled' : ''}`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container">
                <nav className="nav">
                    <motion.div
                        className="logo"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <span className="gradient-text">Turizmi Kosovë</span>
                    </motion.div>

                    <div className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
                        <motion.a
                            href="#home"
                            onClick={(e) => { e.preventDefault(); scrollToSection('home') }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            Home
                        </motion.a>
                        <motion.a
                            href="#destinacione"
                            onClick={(e) => { e.preventDefault(); scrollToSection('destinacione') }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            Destinacione
                        </motion.a>
                        <motion.a
                            href="#galeri"
                            onClick={(e) => { e.preventDefault(); scrollToSection('galeri') }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            Galeri
                        </motion.a>
                        <motion.a
                            href="#kontakt"
                            onClick={(e) => { e.preventDefault(); scrollToSection('kontakt') }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            Kontakt
                        </motion.a>
                    </div>

                    <button
                        className="mobile-menu-btn"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </nav>
            </div>
        </motion.header>
    )
}

export default Header
