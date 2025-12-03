import { motion } from 'framer-motion'
import './Footer.css'

function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer id="kontakt" className="footer">
            <div className="container">
                <div className="footer-content">
                    <motion.div
                        className="footer-section"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="gradient-text">Turizmi Kosovë</h3>
                        <p>Zbulo bukuritë e Kosovës dhe eksploro destinacione të paharrueshme.</p>
                    </motion.div>

                    <motion.div
                        className="footer-section"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        <h4>Kontakti</h4>
                        <p>📧 info@turizmikosove.com</p>
                        <p>📱 +383 XX XXX XXX</p>
                    </motion.div>

                    <motion.div
                        className="footer-section"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <h4>Na Ndiqni</h4>
                        <div className="social-links">
                            <motion.a
                                href="#"
                                className="social-link"
                                whileHover={{ scale: 1.2, rotate: 5 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                📘 Facebook
                            </motion.a>
                            <motion.a
                                href="#"
                                className="social-link"
                                whileHover={{ scale: 1.2, rotate: 5 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                📷 Instagram
                            </motion.a>
                            <motion.a
                                href="#"
                                className="social-link"
                                whileHover={{ scale: 1.2, rotate: 5 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                🎵 TikTok
                            </motion.a>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    className="footer-bottom"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                >
                    <p>&copy; {currentYear} Turizmi Kosovë. Të gjitha të drejtat e rezervuara.</p>
                </motion.div>
            </div>
        </footer>
    )
}

export default Footer
