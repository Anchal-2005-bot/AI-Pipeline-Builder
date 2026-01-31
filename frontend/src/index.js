import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';  // ← ADD THIS

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <PipelineToolbar />
    <PipelineUI />
    <SubmitButton />  {/* ← ADD THIS */}
  </React.StrictMode>
);
