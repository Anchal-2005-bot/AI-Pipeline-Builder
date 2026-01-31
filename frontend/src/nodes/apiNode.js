import React from 'react';
import BaseNode from './BaseNode';

const ApiNode = ({ id, data }) => {
  return (
    <BaseNode 
      id={id} 
      data={data} 
      type="API"
      inputs={[{ id: 'request' }]}
      outputs={[{ id: 'response' }]}
    >
      <div>
        <label style={{ fontSize: '12px', color: '#666' }}>
          URL:
          <input 
            type="text" 
            placeholder="https://api.example.com" 
            style={{ 
              width: '100%', 
              marginTop: '5px',
              padding: '5px',
              borderRadius: '4px',
              border: '1px solid #ccc',
              fontSize: '11px'
            }} 
          />
        </label>
        <label style={{ fontSize: '12px', color: '#666', marginTop: '8px', display: 'block' }}>
          Method:
          <select style={{ 
            width: '100%', 
            marginTop: '5px',
            padding: '5px',
            borderRadius: '4px',
            border: '1px solid #ccc'
          }}>
            <option>GET</option>
            <option>POST</option>
            <option>PUT</option>
            <option>DELETE</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};

export default ApiNode;