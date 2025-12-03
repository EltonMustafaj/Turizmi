import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import DestinationCard from './components/DestinationCard'
import MapSection from './components/MapSection'
import Gallery from './components/Gallery'
import DestinationOfWeek from './components/DestinationOfWeek'
import TravelTips from './components/TravelTips'
import Footer from './components/Footer'

function App() {
    const destinations = [
        {
            id: 'rugova',
            name: 'Rugova',
            title: 'Kanionet Mahnitëse të Rugovës',
            description: 'Peizazhe mahnitëse dhe male të larta që të lënë pa frymë. Kanione dhe ujëvara piktoreske në një ambient ideal për ata që duan të shijojnë natyrën e virgjër.',
            image: '/images/rugova-canyon.jpg',
            coordinates: [42.6833, 20.2833],
            highlights: ['Kanione spektakolare', 'Ujëvara piktoreske', 'Natyrë e virgjër']
        },
        {
            id: 'brezovica',
            name: 'Brezovica',
            title: 'Brezovica - Parajsa e Skijimit',
            description: 'Një nga destinacionet më të njohura për skijim në Kosovë. Male të mbuluara me borë dhe pamje spektakolare për pushime dimërore dhe relaks në natyrë.',
            image: '/images/brezovica-ski.jpg',
            coordinates: [42.1167, 20.9833],
            highlights: ['Pista skijimi', 'Pamje spektakolare', 'Sporte dimërore']
        },
        {
            id: 'mirusha',
            name: 'Mirusha',
            title: 'Ujëvarat e Mirushës & Liqeni i Batllava',
            description: 'Rezervat natyror i njohur për 13 ujëvarat mahnitëse dhe pyjet e virgjëra. Afër gjendet edhe Liqeni i Batllava, një destinacion i përsosur për shëtitje, piknik dhe relaks në natyrë të pastër.',
            image: '/images/mirusha-waterfalls.jpg',
            coordinates: [42.5833, 20.5167],
            highlights: ['13 ujëvara', 'Liqeni i Batllava', 'Pyje të virgjëra', 'Shëtitje në natyrë']
        },
        {
            id: 'mokna',
            name: 'Mokna',
            title: 'Mokna e Istogut - Peizazhe të Mahnitshme',
            description: 'Një destinacion natyror i veçantë në Istog, i njohur për peizazhet e bukura malore dhe ambientit të qetë. Vend ideal për relaks dhe shijim të natyrës së pastër.',
            image: '/images/kosovo-nature.jpg',
            coordinates: [42.7833, 20.4833],
            highlights: ['Peizazhe malore', 'Ambient i qetë', 'Natyrë e pastër', 'Relaks']
        },
        {
            id: 'peja',
            name: 'Peja',
            title: 'Peja - Qyteti Historik',
            description: 'Qytet historik dhe kulturor me tregje dhe monumente. Kombinon bukuritë natyrore të maleve të Rugovës me pasurinë kulturore dhe shëtitje në qytet.',
            image: '/images/peja-city.jpg',
            coordinates: [42.6589, 20.2881],
            highlights: ['Qendra historike', 'Monumente kulturore', 'Tregu tradicional']
        },
        {
            id: 'prizren',
            name: 'Prizren',
            title: 'Prizreni - Perla e Kosovës',
            description: 'Qendra historike me Kalaja e Prizrenit, monumente kulturore dhe arkitekturë tradicionale. Një qytet që kombinon historinë me bukurinë natyrore.',
            image: '/images/prizren-castle.jpg',
            coordinates: [42.2139, 20.7397],
            highlights: ['Kalaja e Prizrenit', 'Qyteti i vjetër', 'Ura e gurit']
        }
    ]

    return (
        <div className="App">
            <Header />
            <Hero />

            <section id="destinacione" className="section">
                <div className="container">
                    <h2 className="section-title">Destinacionet Kryesore</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
                        {destinations.map((dest) => (
                            <DestinationCard key={dest.id} destination={dest} />
                        ))}
                    </div>
                </div>
            </section>

            <MapSection destinations={destinations} />

            <DestinationOfWeek />

            <Gallery />

            <TravelTips />

            <Footer />
        </div>
    )
}

export default App
