import React from 'react';

function Header() {
  return (
    <header className="bg-dark text-white py-4 mb-4">
      <div className="container">
        <h1 className="display-4 fw-bold">
          <span className="text-warning">Countries</span> and Stuff
        </h1>
        <p className="lead mb-0">Explore information about countries around the world</p>
      </div>
    </header>
  );
}

export default Header;