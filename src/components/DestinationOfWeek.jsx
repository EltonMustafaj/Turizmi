import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import './DestinationOfWeek.css'

function DestinationOfWeek() {
    const [showModal, setShowModal] = useState(false)

    const featured = {
        name: 'Mirusha',
        title: 'Ujëvarat Mahnitëse të Mirushës',
        description: 'Zbulo bukurinë e 13 ujëvarave të Mirushës, një nga destinacionet më spektakolare natyrore në Kosovë. Uji i kristaltë, pyjet e virgjëra dhe peizazhet mahnitëse të bëjnë këtë vend të përsosur për një aventurë të paharrueshme.',
        image: '/images/mirusha-waterfalls.jpg',
        highlights: ['13 Ujëvara', 'Hiking Trails', 'Piknik në Natyrë', 'Fotografi Mahnitëse']
    }

    return (
        <section className="section dotw-section">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Destinacioni i Javës
                </motion.h2>

                <motion.div
                    className="dotw-card glass-card"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="dotw-grid">
                        <motion.div
                            className="dotw-image"
                            whileHover={{ scale: 1.05 }}
                        >
                            <img src={featured.image} alt={featured.name} />
                            <div className="dotw-badge">⭐ E Zgjedhur</div>
                        </motion.div>

                        <div className="dotw-content">
                            <motion.h3
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                            >
                                {featured.title}
                            </motion.h3>

                            <motion.p
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                            >
                                {featured.description}
                            </motion.p>

                            <div className="dotw-highlights">
                                {featured.highlights.map((highlight, index) => (
                                    <motion.span
                                        key={index}
                                        className="dotw-highlight"
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.4 + index * 0.1 }}
                                    >
                                        ✓ {highlight}
                                    </motion.span>
                                ))}
                            </div>

                            <motion.button
                                className="btn btn-primary"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.8 }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setShowModal(true)}
                            >
                                Mëso Më Shumë
                            </motion.button>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Mirusha Modal */}
            <AnimatePresence>
                {showModal && (
                    <motion.div
                        className="mirusha-modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setShowModal(false)}
                    >
                        <motion.div
                            className="mirusha-modal"
                            initial={{ scale: 0.8, opacity: 0, y: 50 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.8, opacity: 0, y: 50 }}
                            transition={{ type: 'spring', damping: 25 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>

                            <div className="modal-header">
                                <h2>Ujëvarat Mahnitëse të Mirushës</h2>
                                <p className="modal-subtitle">Zbulo bukurinë e 13 ujëvarave të Mirushës, një nga destinacionet më spektakolare natyrore të Kosovës.</p>
                            </div>

                            <div className="modal-content">
                                <div className="modal-intro">
                                    <p>Ky vend unik ofron peizazhe mahnitëse, pyje të virgjëra dhe lumenj të kristaltë që rrjedhin mes maleve. Ujëvarat ndryshojnë në madhësi dhe formë, duke krijuar një panoramë të jashtëzakonshme dhe një ambient perfekt për aventurierët dhe natyrdashësit.</p>
                                </div>

                                <div className="modal-section">
                                    <h3>🌿 Bukuria Natyrale</h3>
                                    <ul>
                                        <li><strong>Ujë i kristaltë:</strong> Secila ujëvarë ofron një pamje magjike me ujin që rrjedh i pastër dhe i freskët.</li>
                                        <li><strong>Pyje të virgjëra:</strong> Rreth 13 ujëvarat shtrihen mes pyjeve të dendur dhe gjelbërimit të pandryshuar.</li>
                                        <li><strong>Peizazhe mahnitëse:</strong> Luginat dhe shkëmbinjtë e Mirushës krijojnë një pamje spektakolare që ndryshon me çdo stinë.</li>
                                        <li><strong>Flora dhe fauna:</strong> Zona është shtëpi për shumë lloje bimësh dhe kafshësh, duke e bërë një destinacion ideal për natyrën dhe fotografët.</li>
                                    </ul>
                                </div>

                                <div className="modal-section">
                                    <h3>🥾 Aktivitete për Vizitorët</h3>
                                    <ul>
                                        <li><strong>Hiking Trails:</strong> Rrugë të shtruara dhe shtegu të natyrës për hiking, të përshtatshme për fillestarë dhe eksperte.</li>
                                        <li><strong>Piknik në natyrë:</strong> Zona përreth ujëvarave ofron vende të qeta për piknik dhe relaks.</li>
                                        <li><strong>Fotografi mahnitëse:</strong> Secili kënd i ujëvarave është një mundësi perfekte për foto panoramike dhe natyrë.</li>
                                        <li><strong>Eksplorim i aventurës:</strong> Shkëmbinjtë dhe shtigjet ofrojnë mundësi për eksplorim dhe zbulim të ambientit të egër.</li>
                                    </ul>
                                </div>

                                <div className="modal-section">
                                    <h3>✨ Përvoja e Vizitorit</h3>
                                    <p>Vizitorët mund të kalojnë një ditë të plotë duke eksploruar ujëvarat, duke dëgjuar zërin e ujit që rrjedh dhe duke shijuar ajrin e pastër malor. Mirusha është vend ideal për familje, grupet e shokëve dhe ata që kërkojnë qetësi larg qytetit.</p>
                                </div>

                                <div className="modal-section">
                                    <h3>📍 Informacione Praktike</h3>
                                    <ul>
                                        <li><strong>Si të arrini:</strong> Mirusha ndodhet afër Pejës dhe mund të arrihet lehtë me makinë ose autobus.</li>
                                        <li><strong>Koha më e mirë për vizitë:</strong> Pranvera dhe vera për të shijuar ujëvarat me ujë të bollshëm dhe natyrë të gjelbër.</li>
                                        <li><strong>Veshja dhe pajisjet:</strong> Këpucë të forta për hiking, kamera për foto, ujë dhe ushqim për piknik.</li>
                                    </ul>
                                </div>

                                <div className="modal-highlights">
                                    <div className="highlight-item">🌿 13 ujëvara të mahnitshme</div>
                                    <div className="highlight-item">🥾 Shtegtime natyrore dhe hiking trails</div>
                                    <div className="highlight-item">📸 Mundësi të shkëlqyera për fotografi</div>
                                    <div className="highlight-item">🏞️ Ambient i qetë dhe relaksues</div>
                                    <div className="highlight-item">🍃 Pyje dhe natyrë e virgjër</div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}

export default DestinationOfWeek
