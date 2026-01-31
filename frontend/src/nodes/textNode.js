import { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [currText]);

  // Extract variables from text
  useEffect(() => {
    const regex = /\{\{([^}]+)\}\}/g;
    const matches = [];
    let match;
    
    while ((match = regex.exec(currText)) !== null) {
      const varName = match[1].trim();
      if (!matches.includes(varName)) {
        matches.push(varName);
      }
    }
    
    setVariables(matches);
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  return (
    <div style={{
      padding: '16px',
      border: '2px solid #334155',
      borderRadius: '12px',
      background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
      minWidth: '250px',
      maxWidth: '400px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    }}>
      {/* Dynamic Input Handles for Variables */}
      {variables.map((varName, idx) => (
        <Handle
          key={`var-${varName}`}
          type="target"
          position={Position.Left}
          id={varName}
          style={{
            top: `${((idx + 1) * 100) / (variables.length + 1)}%`,
            background: '#667eea',
            width: '12px',
            height: '12px',
            border: '2px solid white',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
          }}
        />
      ))}

      {/* Node Header */}
      <div style={{
        fontWeight: '700',
        marginBottom: '12px',
        color: '#1e293b',
        fontSize: '15px',
        borderBottom: '2px solid #e2e8f0',
        paddingBottom: '8px'
      }}>
        Text
      </div>

      {/* Text Area */}
      <label style={{ display: 'block', marginBottom: '8px' }}>
        <span style={{ fontSize: '12px', color: '#64748b', display: 'block', marginBottom: '4px' }}>
          Text:
        </span>
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          placeholder="Enter text with {{variables}}"
          style={{
            width: '100%',
            minHeight: '60px',
            maxHeight: '300px',
            padding: '8px',
            borderRadius: '6px',
            border: '1px solid #cbd5e1',
            fontSize: '13px',
            fontFamily: 'monospace',
            resize: 'none',
            overflow: 'hidden'
          }}
        />
      </label>

      {/* Variables Display */}
      {variables.length > 0 && (
        <div style={{
          marginTop: '8px',
          padding: '8px',
          background: '#f1f5f9',
          borderRadius: '6px',
          fontSize: '11px',
          color: '#475569'
        }}>
          <strong>Variables:</strong> {variables.join(', ')}
        </div>
      )}

      {/* Output Handle */}
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        style={{
          background: '#764ba2',
          width: '12px',
          height: '12px',
          border: '2px solid white',
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
        }}
      />
    </div>
  );
};