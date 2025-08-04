import React from 'react';
import Image from 'next/image';
import { StyledBox } from './styled';

const BackGroundComponent = () => {
  return (
    <StyledBox>
      <Image
        layout="fill"
        style={{ objectFit: 'cover' }}
        src="https://res.cloudinary.com/dkdsf8hw3/image/upload/v1728680003/Image_tx6ebg.png"
        alt="Image alt"
      />
    </StyledBox>
  );
};

export default BackGroundComponent;
