'use client';

import React, { useEffect, useState } from 'react';
import { Autocomplete } from '@mui/material';
import { Controller, useFormContext } from 'react-hook-form';
import { StyledInputWrapper, StyledLabel } from '../Input/styled';
import { StyledTextField } from './styled';
import { Option } from '@/types';

interface SelectInputProps {
  name: string;
  label?: string;
  placeholder?: string;
  options: Option[];
}

const SelectInput = ({
  name,
  label,
  placeholder,
  options,
}: SelectInputProps) => {
  const { control } = useFormContext();
  const [localOptions, setLocalOptions] = useState<Option[]>(options);

  useEffect(() => {
    setLocalOptions(options);
  }, [options]);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <StyledInputWrapper>
          <StyledLabel htmlFor={name}>{label}</StyledLabel>
          <Autocomplete
            {...field}
            options={localOptions}
            getOptionLabel={(option) =>
              option && option.label ? option.label : ''
            }
            onChange={(event, newValue) => {
              if (
                newValue &&
                typeof newValue === 'object' &&
                !localOptions.includes(newValue)
              ) {
                setLocalOptions((prev) => [...prev, newValue]);
              }
              field.onChange(newValue?.value || '');
            }}
            renderInput={(params) => (
              <StyledTextField
                {...params}
                variant="outlined"
                fullWidth
                InputProps={{
                  ...params.InputProps,
                  endAdornment: null,
                }}
                error={!!error}
                placeholder={placeholder}
                helperText={error ? error.message : ''}
              />
            )}
            isOptionEqualToValue={(option, value) =>
              option.value === value.value
            }
            noOptionsText="Місто не знайдено"
          />
        </StyledInputWrapper>
      )}
    />
  );
};

export default SelectInput;
