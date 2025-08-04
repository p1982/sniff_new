'use client';
import React from 'react';
import { Radio } from '@mui/material';
import { Controller, useFormContext } from 'react-hook-form';
import { StyledFormControlLabel, StyledRadioGroup } from './styled';
import { IRadioGroup } from '@/types';

const RadioInput = ({
  name,
  options,
  isBorderShown,
}: {
  name: string;
  options: IRadioGroup[];
  isBorderShown: boolean;
}) => {
  const { control, watch } = useFormContext();
  const organizationStatus = watch(name);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <StyledRadioGroup {...field} row>
          {options.map((option) => (
            <StyledFormControlLabel
              key={option.value}
              value={option.value}
              labelPlacement={isBorderShown ? 'start' : 'end'}
              control={<Radio />}
              label={option.label}
              data-selected={option.value === organizationStatus}
              isBorderShown={isBorderShown}
            />
          ))}
        </StyledRadioGroup>
      )}
    />
  );
};

export default RadioInput;
