import React from 'react';
import AboutMe from './About/AboutMe';
import Banner from './Banner/Banner';
import Blog from './Blog/Blog';
import Contact from './Contact/Contact';
import Education from './Education/Education';
import Experience from './Experience/Experience';
import Footer from './Footer/Footer';
import Projects from './Projects/Projects';
import Skills from './Skills/Skills';

const Home = () => {
    return (
        <div id="home">
            <Banner />
            <AboutMe />
            <Experience />
            <Skills />
            <Education />
            <Projects />
            <Blog />
            <Contact />
            <Footer />
        </div>
    );
};

export default Home;
