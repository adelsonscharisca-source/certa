import React from 'react';

function Item({ item, onEdit, onDelete, onToggleComplete }) {
  return (
    <li className="item-wrapper">
      {/* MARCAR COMO COMPLETADO (Commit 3): Click en el texto lo tacha */}
      <span 
        className={`item-text ${item.completed ? 'completed' : ''}`}
        onClick={() => onToggleComplete(item.id)}
      >
        {item.text}
      </span>
      
      <div>
        {/* BOTONES DIFERENCIADOS POR COLOR (Commit 1) */}
        <button className="btn btn-edit" onClick={() => onEdit(item)}>
          Editar
        </button>
        
        <button className="btn btn-delete" onClick={() => onDelete(item.id)}>
          Eliminar
        </button>
      </div>
    </li>
  );
}

export default Item;