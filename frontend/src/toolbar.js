// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
    const nodeType = [
        { type: 'customInput', label: 'Input' },
        { type: 'llm', label: 'LLM' },
        { type: 'customOutput', label: 'Output' },
        { type: 'text', label: 'Text' },
        { type: 'api', label: 'API Request' },
        { type: 'math', label: 'Math' },
        { type: 'filter', label: 'Filter' },
        { type: 'transform', label: 'Transform' },
        { type: 'timer', label: 'Timer' }
    ]

    return (
        <div style={{ padding: '10px' }}>
            <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {nodeType.map((node, index) => (
                    <DraggableNode type={node.type} label={node.label} key={index} />
                ))}
            </div>
        </div>
    );
};
