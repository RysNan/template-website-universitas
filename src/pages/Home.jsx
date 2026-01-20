import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import BeritaTerbaru from '../components/BeritaTerbaru';
import ProgramUnggulan from '../components/ProgramUnggulan';
import Kontak from '../components/Kontak';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <>
            <Hero />
            <BeritaTerbaru />
            <ProgramUnggulan />
            <Kontak />
        </>
    );
};

export default Home;
