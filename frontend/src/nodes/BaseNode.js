// BaseNode.js

import { Handle } from 'reactflow';

export const BaseNode = ({ id, label, children, handles = [], style = {} }) => {
  return (
    <div 
      style={{
        width: 'auto', 
        height: 'auto', 
        minHeight: 80, 
        border: '1px solid black', 
        borderRadius: 5,
        backgroundColor: '#fff',
        padding: 10,
        ...style
      }}
    >
      {handles.map((handle, index) => (
        <Handle
          key={`${id}-handle-${index}`}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={handle.style}
        />
      ))}
      <div style={{ marginBottom: 10, fontWeight: 'bold' }}>
        <span>{label}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        {children}
      </div>
    </div>
  );
};
