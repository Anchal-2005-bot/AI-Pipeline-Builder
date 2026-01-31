import React from 'react';
import BaseNode from './BaseNode';

const TransformNode = ({ id, data }) => {
  return (
    <BaseNode 
      id={id} 
      data={data} 
      type="Transform"
      inputs={[{ id: 'input' }]}
      outputs={[{ id: 'output' }]}
    >
      <div>
        <label style={{ fontSize: '12px', color: '#666' }}>
          Operation:
          <select style={{ 
            width: '100%', 
            marginTop: '5px',
            padding: '5px',
            borderRadius: '4px',
            border: '1px solid #ccc'
          }}>
            <option>uppercase</option>
            <option>lowercase</option>
            <option>trim</option>
            <option>reverse</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};

export default TransformNode;