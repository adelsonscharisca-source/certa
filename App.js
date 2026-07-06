import React, { useState, useEffect } from 'react';
import Form from './Form';
import List from './List';
import './App.css';

function App() {
  // Persistencia inicial en LocalStorage
  const [items, setItems] = useState(() => {
    const savedItems = localStorage.getItem('crud_items');
    return savedItems ? JSON.parse(savedItems) : [];
  });

  const [inputVal, setInputVal] = useState('');
  const [currentItem, setCurrentItem] = useState(null);
  
  // BUSCADOR (Commit 3): Estado para el término de búsqueda
  const [searchTerm, setSearchTerm] = useState('');

  // Sincronizar con LocalStorage cada vez que cambien los items
  useEffect(() => {
    localStorage.setItem('crud_items', JSON.stringify(items));
  }, [items]);

  // Agregar o Editar Elemento
  const handleAddOrUpdate = (text) => {
    if (currentItem) {
      // Editar existente
      setItems(items.map(item => item.id === currentItem.id ? { ...item, text } : item));
      setCurrentItem(null);
    } else {
      // Agregar nuevo
      const newItem = {
        id: Date.now(),
        text: text,
        completed: false // Propiedad para Commit 3
      };
      setItems([...items, newItem]);
    }
    setInputVal('');
  };

  // Preparar para editar
  const handleEdit = (item) => {
    setCurrentItem(item);
    setInputVal(item.text);
  };

  // Eliminar elemento con CONFIRMACIÓN (Commit 2)
  const handleDelete = (id) => {
    const confirmDelete = window.confirm("¿Estás seguro de que deseas eliminar este elemento?");
    if (confirmDelete) {
      setItems(items.filter(item => item.id !== id));
      if (currentItem && currentItem.id === id) {
        setCurrentItem(null);
        setInputVal('');
      }
    }
  };

  // Alternar estado completado (Commit 3)
  const handleToggleComplete = (id) => {
    setItems(items.map(item => item.id === id ? { ...item, completed: !item.completed } : item));
  };

  // BOTÓN PARA BORRAR TODO (Commit 3)
  const handleClearAll = () => {
    const confirmClear = window.confirm("⚠️ ¿Estás seguro de que quieres borrar TODOS los elementos?");
    if (confirmClear) {
      setItems([]);
      setCurrentItem(null);
      setInputVal('');
    }
  };

  // FILTRAR ELEMENTOS (Commit 3)
  const filteredItems = items.filter(item =>
    item.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <h1>Mi CRUD React</h1>

      {/* BUSCADOR (Commit 3) */}
      <input
        type="text"
        className="crud-input"
        placeholder="🔍 Buscar elemento..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginBottom: '15px' }} 
      />

      {/* CONTADOR (Commit 2) */}
      <div className="counter-text">
        Total: {items.length} {items.length === 1 ? 'elemento' : 'elementos'}
      </div>

      <Form 
        onSubmit={handleAddOrUpdate} 
        currentItem={currentItem} 
        inputVal={inputVal}
        setInputVal={setInputVal}
      />

      <List 
        items={filteredItems} 
        onEdit={handleEdit} 
        onDelete={handleDelete}
        onToggleComplete={handleToggleComplete}
      />

      {/* BOTÓN BORRAR TODO (Commit 3) */}
      {items.length > 0 && (
        <button className="btn btn-clear-all" onClick={handleClearAll}>
          Borrar Todo
        </button>
      )}
    </div>
  );
}

export default App;