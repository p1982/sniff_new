import React, { useState } from 'react';
import { Typography, AccordionDetails } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import RadioInput from '../Radio/Radio';
import { IRadioGroup, Option } from '../../types';
import SelectInput from '../Select/SelectInput';
import CheckboxGroup from '../CheckBoxGroup/CheckBoxGroup';
import {
  StyledAccordion,
  StyledAccordionSummary,
  StyledIconButton,
} from './styled';

const AccordionComponent = ({
  title,
  optionsRadio,
  optionSelect,
  optionCheckbox,
  name,
  label,
  placeholder,
}: {
  title: string;
  name: string;
  optionsRadio?: IRadioGroup[];
  optionSelect?: Option[];
  optionCheckbox?: string[];
  label?: string;
  placeholder?: string;
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggle = () => {
    setIsExpanded((prev) => !prev);
  };

  return (
    <StyledAccordion expanded={isExpanded} onChange={handleToggle}>
      <StyledAccordionSummary>
        <StyledIconButton size="small" edge="start" disableRipple>
          {isExpanded ? <RemoveIcon /> : <AddIcon />}
        </StyledIconButton>
        <Typography variant="body2">{title}</Typography>
      </StyledAccordionSummary>
      <AccordionDetails>
        {optionsRadio && (
          <RadioInput
            name={name}
            options={optionsRadio}
            isBorderShown={false}
          />
        )}
        {optionCheckbox && (
          <CheckboxGroup name={name} options={optionCheckbox} />
        )}
        {optionSelect && (
          <SelectInput
            name={name}
            label={label}
            placeholder={placeholder}
            options={optionSelect}
          />
        )}
      </AccordionDetails>
    </StyledAccordion>
  );
};

export default AccordionComponent;
