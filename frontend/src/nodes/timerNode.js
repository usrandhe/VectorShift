// timerNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TimerNode = ({ id, data }) => {
  const [interval, setInterval] = useState(data?.interval || 1000);

  const handles = [
    { type: 'source', position: Position.Right, id: `${id}-trigger` }
  ];

  return (
    <BaseNode id={id} label="Timer Trigger" handles={handles}>
      <label>
        Interval (ms):
        <input 
          type="number" 
          value={interval} 
          onChange={(e) => setInterval(e.target.value)} 
        />
      </label>
    </BaseNode>
  );
}
