import React from 'react';
import BaseNode from './BaseNode';

const FilterNode = ({ id, data }) => {
  return (
    <BaseNode 
      id={id} 
      data={data} 
      type="Filter"
      inputs={[{ id: 'input' }]}
      outputs={[{ id: 'output' }]}
    >
      <div>
        <label style={{ fontSize: '12px', color: '#666' }}>
          Condition:
          <input 
            type="text" 
            placeholder="e.g., value > 10" 
            style={{ 
              width: '100%', 
              marginTop: '5px',
              padding: '5px',
              borderRadius: '4px',
              border: '1px solid #ccc'
            }} 
          />
        </label>
      </div>
    </BaseNode>
  );
};

export default FilterNode;