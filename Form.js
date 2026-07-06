import React from 'react';

function Form({ onSubmit, currentItem, inputVal, setInputVal }) {
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // VALIDACIÓN (Commit 2): No permite vacíos ni solo espacios
    if (!inputVal.trim()) {
      alert("⚠️ Por favor, ingresa un texto válido (no puede estar vacío).");
      return;
    }
    
    onSubmit(inputVal);
  };

  return (
    <form onSubmit={handleSubmit} className="crud-form">
      <input
        type="text"
        className="crud-input"
        placeholder="Escribe un elemento..."
        value={inputVal}
        onChange={(e) => setInputVal(e.target.value)}
      />
      <button type="submit" className="btn btn-submit">
        {currentItem ? 'Actualizar' : 'Agregar'}
      </button>
    </form>
  );
}

export default Form;