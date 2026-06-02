import React, { useState } from 'react';
function VirtulizedList({ list, height, width, itemHeight }) {
  const [indices, setIndices] = useState([0, Math.ceil(height / itemHeight)]);
  let visibleList = list && list?.slice(indices[0], indices[1] + 1);

  const handleScroll = (e) => {
    const scrollTop = e.target.scrollTop;
    const BUFFER = 5;

    const newStartIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - BUFFER);
    const newEndIndex = newStartIndex + Math.ceil(height / itemHeight) + BUFFER * 2;

    setIndices([newStartIndex, newEndIndex]);
  }

  return (
    <div onScroll={(e) => handleScroll(e)} className="container" style={{ height, width, background: "grey", overflow: "auto" }}>
      <div style={{ height: list && list?.length * itemHeight, position: "relative" }}>
        {
          visibleList?.map((item, index) => {
            return (<div
              key={item}
              className="item"
              style={{
                background: "coral",
                height: itemHeight,
                borderTop: "5px solid grey",
                position: "absolute",
                top: (indices[0] + index) * itemHeight,
                width,
              }}>
              {"Item No:" + item}
            </div>);
          })
        }
      </div>
    </div>
  );
}

export default VirtulizedList;
