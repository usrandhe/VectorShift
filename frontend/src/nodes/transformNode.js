// transformNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TransformNode = ({ id, data }) => {
  const [transformType, setTransformType] = useState(data?.transformType || 'JSON_TO_STRING');

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-input` },
    { type: 'source', position: Position.Right, id: `${id}-output` }
  ];

  return (
    <BaseNode id={id} label="Transform" handles={handles}>
      <label>
        Type:
        <select value={transformType} onChange={(e) => setTransformType(e.target.value)}>
          <option value="JSON_TO_STRING">JSON to String</option>
          <option value="STRING_TO_JSON">String to JSON</option>
          <option value="CSV_TO_JSON">CSV to JSON</option>
        </select>
      </label>
    </BaseNode>
  );
}
