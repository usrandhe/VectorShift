// filterNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'x > 0');

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-input` },
    { type: 'source', position: Position.Right, id: `${id}-true`, style: { top: '30%' } },
    { type: 'source', position: Position.Right, id: `${id}-false`, style: { top: '70%' } }
  ];

  return (
    <BaseNode id={id} label="Filter" handles={handles}>
      <label>
        Condition:
        <input 
          type="text" 
          value={condition} 
          onChange={(e) => setCondition(e.target.value)} 
        />
      </label>
    </BaseNode>
  );
}
