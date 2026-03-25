// mathNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const MathNode = ({ id, data }) => {
  const [operator, setOperator] = useState(data?.operator || 'add');

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-input1`, style: { top: '30%' } },
    { type: 'target', position: Position.Left, id: `${id}-input2`, style: { top: '70%' } },
    { type: 'source', position: Position.Right, id: `${id}-output` }
  ];

  return (
    <BaseNode  id={id} label="Math Operation" handles={handles}>
      <label>
        Operator:
        <select value={operator} onChange={(e) => setOperator(e.target.value)}>
          <option value="add">Add (+)</option>
          <option value="subtract">Subtract (-)</option>
          <option value="multiply">Multiply (*)</option>
          <option value="divide">Divide (/)</option>
        </select>
      </label>
    </BaseNode>
  );
}
