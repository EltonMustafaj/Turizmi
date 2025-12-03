import { motion, AnimatePresence } from 'framer-motion'
import './DestinationModal.css'

const destinationDetails = {
    rugova: {
        location: 'Rreth 10 km nga qyteti i Pejës, në pjesën perëndimore të Kosovës, në Malet e Sharrit.',
        characteristics: 'Kanione të thella, shkëmbinj me forma të jashtëzakonshme, ujëvara piktoreske dhe lugina me gjelbërim të dendur.',
        fullDescription: 'Kanionet e Rugovës janë ndër më të bukurat në Kosovë dhe ofrojnë pamje mahnitëse të maleve të larta dhe lumenjve që rrjedhin nëpër kanione. Ky ambient është perfekt për hiking, eksplorim natyror dhe fotografi. Uji i pastër i lumenjve dhe ajri malor e bëjnë një vend ideal për relaks dhe aventura në natyrë.',
        activities: ['Hiking', 'Kamping', 'Eksplorim i kanioneve', 'Foto panoramike', 'Piknik në natyrë'],
        uniqueFeature: 'Rugova shquhet për kanionet e saj të thella dhe peizazhet që ndryshojnë sipas stinës; dimri sjell male të mbuluara me borë, ndërsa pranvera dhe vera gjelbërojnë luginat dhe pyjet.'
    },
    brezovica: {
        location: 'Në Malet e Sharrit, afër qytetit të Therandës, rreth 80 km nga Prishtina.',
        characteristics: 'Resort dimëror i njohur me male të larta, pishina bore dhe piste të shumta për skijim dhe snowboarding.',
        fullDescription: 'Brezovica është destinacioni më i njohur dimëror në Kosovë. Male të mbuluara me borë dhe pamje të jashtëzakonshme e bëjnë këtë vend të përsosur për skijim, aventura dimërore dhe pushime relaksuese. Peizazhet malore ofrojnë gjithashtu mundësi për hiking veror dhe eksplorim gjatë stinës së ngrohtë.',
        activities: ['Skijim', 'Snowboarding', 'Hiking veror', 'Shëtitje panoramike', 'Fotografi dimërore'],
        uniqueFeature: 'Kombinimi i sporteve dimërore me bukuritë natyrore e bën Brezovicën një destinacion gjithë-stinor.'
    },
    mirusha: {
        location: 'Mirusha ndodhet afër Pejës, ndërsa Liqeni i Batllavës rreth 15 km larg Prishtinës.',
        characteristics: 'Rezervat natyror me 13 ujëvara, lumenj të kristaltë, pyje të dendura dhe Liqenin e Batllavës me ujë të pastër dhe i qetë.',
        fullDescription: 'Zona e Mirushës ofron një kombinim të rrallë të ujëvarave të shumta, peizazheve malore dhe pyjeve të virgjëra. Secila ujëvarë ka karakterin e vet unik dhe krijon një ambient të jashtëzakonshëm për shëtitje, piknik dhe fotografi natyrore. Liqeni i Batllavës shton mundësi për aktivitete ujore dhe relaks pranë ujit.',
        activities: ['Hiking', 'Shëtitje në natyrë', 'Piknik', 'Fotografi', 'Shëtitje pranë liqenit', 'Eksplorim i rezervatit'],
        uniqueFeature: 'Kombinimi i 13 ujëvarave me Liqenin e Batllavës krijon një ambient të mrekullueshëm natyror unik në Kosovë.'
    },
    mokna: {
        location: 'Në komunën e Istogut, rreth 40 km nga Prishtina.',
        characteristics: 'Male të larta, lugina të gjera dhe peizazhe të paprekura.',
        fullDescription: 'ShiMokna ofron qetësi dhe relaks në një ambient të virgjër. Peizazhet malore janë ideale për vizitorët që kërkojnë kontakte me natyrën dhe fotografi panoramike. Zona është e mbuluar me pyje dhe livadhe të bukura, duke krijuar një ambient të përshtatshëm për aventurë ose pushime.',
        activities: ['Hiking', 'Shëtitje natyrore', 'Fotografi', 'Piknik', 'Relaks'],
        uniqueFeature: 'Peizazhet e paprekura dhe qetësia e vendit e bëjnë ShiMoknën një destinacion unik për ata që duan larg qetësinë e qytetit.'
    },
    peja: {
        location: 'Perëndimi i Kosovës, pranë Kanioneve të Rugovës.',
        characteristics: 'Qytet me histori të pasur, tregje tradicionale, monumente kulturore dhe peizazhe natyrore përreth.',
        fullDescription: 'Peja kombinon bukuritë natyrore të maleve të Rugovës me pasurinë kulturore. Qyteti ofron shëtitje nëpër tregjet tradicionale, vizita monumentesh historike dhe mundësi për aventurë në natyrë pranë qytetit.',
        activities: ['Shëtitje në qytet', 'Vizita muze', 'Eksplorim natyror', 'Fotografi'],
        uniqueFeature: 'Bashkimi i historisë me natyrën malore e bën Pejën një destinacion gjithëpërfshirës.'
    },
    prizren: {
        location: 'Jugperëndimi i Kosovës, afër kufirit me Shqipërinë.',
        characteristics: 'Qytet historik me kalaja, monumente kulturore, ura gurë dhe arkitekturë tradicionale.',
        fullDescription: 'Prizreni është qyteti më i bukur historik në Kosovë, ku historia dhe natyra bashkohen. Kalaja e Prizrenit, urat e gurit dhe rrugicat e qytetit të vjetër e bëjnë destinacion unik për vizitorët. Një vend perfekt për shëtitje kulturore dhe fotografi.',
        activities: ['Vizita në Kalaja e Prizrenit', 'Shëtitje në qytetin e vjetër', 'Fotografi', 'Eksplorim i monumenteve', 'Art tradicional'],
        uniqueFeature: 'Kombinimi i historisë, arkitekturës tradicionale dhe natyrës së bukur e bën Prizrenin "perlën e Kosovës".'
    }
}

function DestinationModal({ destination, isOpen, onClose }) {
    if (!destination || !isOpen) return null

    const details = destinationDetails[destination.id]
    if (!details) return null

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="destination-modal-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        className="destination-modal"
                        initial={{ scale: 0.8, opacity: 0, y: 50 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.8, opacity: 0, y: 50 }}
                        transition={{ type: 'spring', damping: 25 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button className="modal-close" onClick={onClose}>✕</button>

                        <div className="modal-header">
                            <h2>{destination.title}</h2>
                            <p className="modal-subtitle">{destination.name}</p>
                        </div>

                        <div className="modal-content">
                            <div className="modal-section">
                                <h3>📍 Vendndodhja</h3>
                                <p>{details.location}</p>
                            </div>

                            <div className="modal-section">
                                <h3>✨ Karakteristikat</h3>
                                <p>{details.characteristics}</p>
                            </div>

                            <div className="modal-section">
                                <h3>📖 Përshkrim</h3>
                                <p>{details.fullDescription}</p>
                            </div>

                            <div className="modal-section">
                                <h3>🎯 Aktivitete</h3>
                                <ul className="activities-list">
                                    {details.activities.map((activity, index) => (
                                        <motion.li
                                            key={index}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                        >
                                            {activity}
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>

                            <div className="modal-section unique-feature">
                                <h3>🌟 Karakter i Veçantë</h3>
                                <p>{details.uniqueFeature}</p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default DestinationModal
