import { motion } from 'framer-motion'
import './TravelTips.css'

function TravelTips() {
    const tips = [
        {
            icon: '🗺️',
            title: 'Planifikimi',
            description: 'Planifiko udhëtimin tënd paraprakisht dhe kontrollo kushtet e motit për destinacionin që do të vizitosh.'
        },
        {
            icon: '🚗',
            title: 'Transporti',
            description: 'Shumica e destinacioneve janë të arritshme me makinë. Rrugët janë në gjendje të mirë, por rekomandohet kujdes në zonat malore.'
        },
        {
            icon: '🏨',
            title: 'Akomodimi',
            description: 'Rezervo akomodimin paraprakisht, veçanërisht gjatë sezonit turistik (verë dhe dimër).'
        },
        {
            icon: '📸',
            title: 'Fotografia',
            description: 'Mos harro kamerën! Peizazhet e Kosovës ofrojnë mundësi të shkëlqyera për fotografi mahnitëse.'
        },
        {
            icon: '🥾',
            title: 'Pajisjet',
            description: 'Mbaj këpucë të rehatshme për ecje dhe veshje të përshtatshme për aktivitete në natyrë.'
        },
        {
            icon: '🍽️',
            title: 'Ushqimi Lokal',
            description: 'Provo kuzhinën tradicionale shqiptare në restorantet lokale për një përvojë autentike.'
        }
    ]

    return (
        <section className="section tips-section">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Këshilla për Udhëtarë
                </motion.h2>

                <div className="tips-grid">
                    {tips.map((tip, index) => (
                        <motion.div
                            key={index}
                            className="tip-card glass-card"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                        >
                            <motion.div
                                className="tip-icon"
                                whileHover={{ scale: 1.2, rotate: 10 }}
                            >
                                {tip.icon}
                            </motion.div>
                            <h3>{tip.title}</h3>
                            <p>{tip.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default TravelTips
