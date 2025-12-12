import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import CountryCard from './components/CountryCard';
import './App.css';

function App() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://restcountries.com/v3.1/all?fields=name,flags,capital,currencies,languages,population');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setCountries(data);
        setError(null);
      } catch (err) {
        console.error('Error fetching countries:', err);
        setError('Failed to load country data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  return (
    <div className="App bg-dark min-vh-100">
      <Header />
      
      <main className="container py-4">
        {loading ? (
          <div className="text-center text-white py-5">
            <div className="spinner-border text-warning" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading countries data...</p>
          </div>
        ) : error ? (
          <div className="alert alert-danger text-center" role="alert">
            <h4 className="alert-heading">Error!</h4>
            <p>{error}</p>
            <button 
              className="btn btn-warning" 
              onClick={() => window.location.reload()}
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            <div className="row mb-4">
              <div className="col">
                <div className="card bg-secondary text-white">
                  <div className="card-body text-center">
                    <h5 className="card-title">
                      <span className="text-warning">{countries.length}</span> Countries Loaded
                    </h5>
                    <p className="card-text mb-0">
                      Showing information about countries from around the world
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="row row-cols-1 row-cols-md-3 g-4">
              {countries.map((country) => (
                <div key={country.name.common} className="col">
                  <CountryCard country={country} />
                </div>
              ))}
            </div>
            
            <div className="row mt-5">
              <div className="col">
                <div className="card bg-dark border-warning text-white">
                  <div className="card-body text-center">
                    <h5 className="card-title text-warning">Countries and Stuff</h5>
                    <p className="card-text">
                      Data provided by REST Countries API
                    </p>
                    <a 
                      href="https://restcountries.com/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn btn-outline-warning"
                    >
                      API Documentation
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </main>
      
      <footer className="bg-black text-white py-4 mt-5">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h5 className="text-warning">Countries and Stuff</h5>
              <p className="mb-0">A React project to explore world countries</p>
            </div>
            <div className="col-md-6 text-md-end">
              <p className="mb-0">
                Created with React & Bootstrap | 
                Color Scheme: Black, Gray & Yellow
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;