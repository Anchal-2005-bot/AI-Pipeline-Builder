import React from 'react';
import { Handle, Position } from 'reactflow';

const BaseNode = ({ id, data, type, inputs = [], outputs = [], children }) => {
  return (
    <div style={{
      padding: '16px',
      border: '2px solid #334155',
      borderRadius: '12px',
      background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
      minWidth: '220px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      transition: 'all 0.2s ease'
    }}>
      {/* Input Handles */}
      {inputs.map((input, idx) => (
        <Handle
          key={`input-${idx}`}
          type="target"
          position={Position.Left}
          id={input.id || `input-${idx}`}
          style={{ 
            top: `${(idx + 1) * (100 / (inputs.length + 1))}%`,
            background: '#667eea',
            width: '12px',
            height: '12px',
            border: '2px solid white',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
          }}
        />
      ))}
      
      {/* Node Content */}
      <div>
        <div style={{
          fontWeight: '700',
          marginBottom: '12px',
          color: '#1e293b',
          fontSize: '15px',
          borderBottom: '2px solid #e2e8f0',
          paddingBottom: '8px'
        }}>
          {type}
        </div>
        {children}
      </div>
      
      {/* Output Handles */}
      {outputs.map((output, idx) => (
        <Handle
          key={`output-${idx}`}
          type="source"
          position={Position.Right}
          id={output.id || `output-${idx}`}
          style={{ 
            top: `${(idx + 1) * (100 / (outputs.length + 1))}%`,
            background: '#764ba2',
            width: '12px',
            height: '12px',
            border: '2px solid white',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
          }}
        />
      ))}
    </div>
  );
};

export default BaseNode;