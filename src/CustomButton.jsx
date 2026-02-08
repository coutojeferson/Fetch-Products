import React from 'react';

const CustomButton = ({ title, handleClick }) => {
  return (
    <div>
      <button onClick={handleClick}>{title}</button>
    </div>
  );
};

export default CustomButton;
