import React from 'react';
import BaseNode from './BaseNode';

const ConditionalNode = ({ id, data }) => {
  return (
    <BaseNode 
      id={id} 
      data={data} 
      type="Conditional"
      inputs={[{ id: 'input' }]}
      outputs={[{ id: 'true' }, { id: 'false' }]}
    >
      <div>
        <label style={{ fontSize: '12px', color: '#666' }}>
          Condition:
          <input 
            type="text" 
            placeholder="if condition" 
            style={{ 
              width: '100%', 
              marginTop: '5px',
              padding: '5px',
              borderRadius: '4px',
              border: '1px solid #ccc'
            }} 
          />
        </label>
        <div style={{ fontSize: '10px', marginTop: '8px', color: '#999' }}>
          True (top) / False (bottom)
        </div>
      </div>
    </BaseNode>
  );
};

export default ConditionalNode;