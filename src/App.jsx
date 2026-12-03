import React from 'react';
import styles from './App.module.css';
import menuItems from './menu.json';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Menu from './components/Menu.jsx';
import RegistrationForm from './components/RegistrationForm.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className={styles.shell}>
      <Header />
      <main>
        <Hero />
        <Menu items={menuItems} />
        <RegistrationForm />
      </main>
      <Footer />
    </div>
  );
}
