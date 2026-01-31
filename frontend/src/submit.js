import { useStore } from "./store";
import { shallow } from 'zustand/shallow';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);

  const handleSubmit = async () => {
    // Prepare the pipeline data
    const pipeline = {
      nodes: nodes.map(node => ({ id: node.id })),
      edges: edges.map(edge => ({
        source: edge.source,
        target: edge.target
      }))
    };

    try {
      // Send to backend
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(pipeline)
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const result = await response.json();

      // Display results in alert
      alert(
        `Pipeline Analysis:\n\n` +
        `Number of Nodes: ${result.num_nodes}\n` +
        `Number of Edges: ${result.num_edges}\n` +
        `Is DAG: ${result.is_dag ? 'Yes ✓' : 'No ✗'}\n\n` +
        (result.is_dag 
          ? 'This is a valid Directed Acyclic Graph!' 
          : 'Warning: This pipeline contains cycles!')
      );

    } catch (error) {
      console.error('Error submitting pipeline:', error);
      alert(
        `Error submitting pipeline:\n\n` +
        `${error.message}\n\n` +
        `Make sure the backend is running on http://localhost:8000`
      );
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '15px'
    }}>
      <button
        type="button"
        onClick={handleSubmit}
        style={{
          padding: '12px 30px',
          fontSize: '16px',
          fontWeight: '600',
          color: 'white',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-2px)';
          e.target.style.boxShadow = '0 6px 12px rgba(0,0,0,0.2)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        }}
      >
        Submit Pipeline
      </button>
    </div>
  );
};