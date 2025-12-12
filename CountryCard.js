import React from 'react';

function CountryCard({ country }) {
  const formatPopulation = (population) => {
    return population.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const getLanguages = (languages) => {
    if (!languages) return 'No data';
    return Object.values(languages).join(', ');
  };

  const getCurrencies = (currencies) => {
    if (!currencies) return 'No data';
    
    const currencyList = Object.values(currencies).map(currency => 
      `${currency.name} (${currency.symbol || 'N/A'})`
    );
    return currencyList.join(', ');
  };

  return (
    <div className="card h-100 border-dark bg-light">
      <div className="card-header bg-secondary text-white d-flex justify-content-between align-items-center">
        <h5 className="card-title mb-0 fw-bold">{country.name.common}</h5>
        <span className="badge bg-dark">
          {country.name.official}
        </span>
      </div>
      <div className="card-body bg-gray-100">
        <div className="text-center mb-3">
          <img 
            src={country.flags.png} 
            alt={`Flag of ${country.name.common}`} 
            className="img-fluid rounded border border-dark"
            style={{ maxHeight: '120px' }}
          />
        </div>
        
        <div className="mb-2">
          <span className="fw-bold text-dark">Capital: </span>
          <span>{country.capital ? country.capital[0] : 'No capital'}</span>
        </div>
        
        <div className="mb-2">
          <span className="fw-bold text-dark">Population: </span>
          <span className="text-warning fw-bold">{formatPopulation(country.population)}</span>
        </div>
        
        <div className="mb-2">
          <span className="fw-bold text-dark">Languages: </span>
          <span>{getLanguages(country.languages)}</span>
        </div>
        
        <div className="mb-0">
          <span className="fw-bold text-dark">Currencies: </span>
          <span>{getCurrencies(country.currencies)}</span>
        </div>
      </div>
      <div className="card-footer bg-dark text-white text-center">
        <small>Country Information</small>
      </div>
    </div>
  );
}

export default CountryCard;