import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header-animated bg-primary text-white text-center py-5 position-relative overflow-hidden">
      <div className="stars">
        {[...Array(30)].map((_, i) => (
          <div key={i} className={`star star${i + 1}`}></div>
        ))}
      </div>
      <h1>Francisco Iván Blanco Ontiveros</h1>
      <p className="mt-3 px-3">
        Ingeniero en Sistemas Computacionales con especialización en Ciberseguridad y amplia versatilidad técnica en diversas áreas relacionadas.
      </p>
    </header>
  );
}

export default Header;
