import React, { memo } from "react";
import { Handle, NodeProps, Position } from "react-flow-renderer";


const CustomNode: React.FC<NodeProps> = ({ data }) => {
  return (
    <div style={{
      padding: 10,
      border: "1px solid #777",
      borderRadius: 5,
      background: "white",
      textAlign: "center"
    }}>
      {data.label}

      <Handle type="target" position={Position.Top} id="top" style={{ background: "#555" }} />
      <Handle type="source" position={Position.Bottom} id="bottom" style={{ background: "#555" }} />
      <Handle type="source" position={Position.Right} id="right-out" style={{ background: "black" }} />
      <Handle type="target" position={Position.Right} id="right-in" style={{ background: "black" }} />
    </div>
  );
};

export default memo(CustomNode);
