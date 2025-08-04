import React from 'react';
import { Checkbox, FormGroup, FormControl } from '@mui/material';
import { Controller, useFormContext } from 'react-hook-form';
import { StyledFormControlLabel } from './styled';

const CheckboxGroup = ({
  name,
  options,
}: {
  name: string;
  options: string[];
}) => {
  const { control } = useFormContext();

  return (
    <FormControl component="fieldset">
      <Controller
        name={name}
        control={control}
        render={({ field: { value = [], onChange } }) => (
          <FormGroup>
            {options.map((option) => (
              <StyledFormControlLabel
                key={option}
                control={
                  <Checkbox
                    checked={value.includes(option)}
                    onChange={(e) => {
                      const { checked } = e.target;
                      if (checked) {
                        onChange([...value, option]);
                      } else {
                        onChange(
                          value.filter((item: string) => item !== option),
                        );
                      }
                    }}
                  />
                }
                label={option}
              />
            ))}
          </FormGroup>
        )}
      />
    </FormControl>
  );
};

export default CheckboxGroup;
