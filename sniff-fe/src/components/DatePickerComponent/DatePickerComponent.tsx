import React from 'react';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { StyledBox, StyledDatePicker } from './styled';
import { Typography } from '@mui/material';
import { SingleInputDateRangeField } from '@mui/x-date-pickers-pro/SingleInputDateRangeField';
import { Controller, useFormContext } from 'react-hook-form';
const DatePickerComponent = ({
  title,
  name,
}: {
  title: string;
  name: string;
}) => {
  const { control } = useFormContext();

  return (
    <StyledBox>
      <Typography variant="body2">{title}</Typography>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <StyledDatePicker
              {...field}
              label="Виберіть дату"
              slots={{ field: SingleInputDateRangeField }}
              onChange={(newValue) => field.onChange(newValue)}
              value={field.value}
            />
          )}
        />
      </LocalizationProvider>
    </StyledBox>
  );
};

export default DatePickerComponent;
