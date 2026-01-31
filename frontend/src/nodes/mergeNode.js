import React from 'react';
import BaseNode from './BaseNode';

const MergeNode = ({ id, data }) => {
  return (
    <BaseNode 
      id={id} 
      data={data} 
      type="Merge"
      inputs={[{ id: 'input1' }, { id: 'input2' }]}
      outputs={[{ id: 'output' }]}
    >
      <div>
        <label style={{ fontSize: '12px', color: '#666' }}>
          Strategy:
          <select style={{ 
            width: '100%', 
            marginTop: '5px',
            padding: '5px',
            borderRadius: '4px',
            border: '1px solid #ccc'
          }}>
            <option>concat</option>
            <option>merge</option>
            <option>combine</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};

export default MergeNode;