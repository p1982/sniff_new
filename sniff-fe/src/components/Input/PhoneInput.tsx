'use client';
import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import TextMaskCustom from './TextMaskCustom';
import { StyledInputWrapper, StyledLabel, StyledTextField } from './styled';

const PhoneInput = ({
  name,
  placeholder,
  label,
}: {
  name: string;
  placeholder: string;
  label?: string;
}) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <StyledInputWrapper>
          <StyledLabel htmlFor={name}>{label}</StyledLabel>
          <StyledTextField
            {...field}
            id={name}
            variant="outlined"
            error={!!error}
            helperText={error ? error.message : ''}
            fullWidth
            placeholder={placeholder}
            InputProps={{
              inputComponent: TextMaskCustom as any,
            }}
          />
        </StyledInputWrapper>
      )}
    />
  );
};

export default PhoneInput;
