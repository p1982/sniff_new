'use client';
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, FormProvider, useWatch } from 'react-hook-form';
import { Box, Button, Typography } from '@mui/material';
import { yupResolver } from '@hookform/resolvers/yup';
import { FormInput, PhoneInput } from '../../components/Input';
import { schemaSignup } from './validationSchema';
import { signup } from '../../store/slices/sessionSlice';
import { useAppDispatch } from '../../store/hooks';
import {
  StyledBox,
  StyledDividerWrapper,
  StyledForm,
  StyledLinkPolicy,
} from './styled';
import RadioInput from '../../components/Radio/Radio';
import SelectInput from '../../components/Select/SelectInput';
import CheckboxInput from '../../components/CheckBox/Checkbox';
import { getCities } from '@/store/slices/citySlice';
import useCitiesOfUkraine from '@/hooks/useCityes';
interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  city?: string;
  organization?: string;
}

const Signup = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const citiesOfUkraine = useCitiesOfUkraine();
  useEffect(() => {
    dispatch(getCities());
  }, [dispatch]);
  const formProps = useForm({
    defaultValues: {
      organizationStatus: 'user',
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      organization: '',
      password: '',
      confirmPassword: '',
      agreeToTerms: false,
    },
    resolver: yupResolver(schemaSignup),
  });

  const organizationStatus = useWatch({
    control: formProps.control,
    name: 'organizationStatus',
  });
  const onSubmit = async (data: FormData) => {
    const sanitizedData = {
      ...data,
      location: data.city,
      phone: data.phone.replace(/\D/g, ''),
    };
    const res = await dispatch(signup(sanitizedData));
    if (res.meta.requestStatus === 'rejected') {
      const payload = res.payload as string;
      if (payload) {
        formProps.setError('email', {
          type: 'server',
          message: payload,
        });
      }
    } else if (res.meta.requestStatus === 'fulfilled') {
      router.push('/');
    }
  };

  return (
    <FormProvider {...formProps}>
      <StyledForm onSubmit={formProps.handleSubmit((data) => onSubmit(data))}>
        <Typography variant="h2">Вітаємо у SNIFF!</Typography>
        <StyledBox>
          <RadioInput
            name="organizationStatus"
            isBorderShown={true}
            options={[
              {
                label: 'Я простий користувач',
                value: 'user',
              },
              {
                label: 'Я представний організації',
                value: 'organization',
              },
            ]}
          />
        </StyledBox>
        <Box display="flex" gap={2}>
          <FormInput
            name="lastName"
            placeholder="Вкажіть прізвище"
            label="Прізвище"
            aria-label="Прізвище"
          />
          <FormInput
            name="firstName"
            placeholder="Вкажіть і’мя"
            label="І’мя"
            aria-label="І’мя"
          />
        </Box>
        {organizationStatus === 'organization' && (
          <FormInput
            name="organization"
            placeholder="Вкажіть назву організації"
            label="Назва організації"
            aria-label="Назва організації"
          />
        )}
        <FormInput
          name="email"
          placeholder="Вкажіть email-адреса"
          label="Email-адреса"
          aria-label="Email-адреса"
        />
        <Box display="flex" gap={2}>
          <PhoneInput
            name="phone"
            placeholder="+380 (XX) XXX-XXXX"
            label="Номер телефону"
            aria-label="Номер телефону"
          />
          <SelectInput
            name="city"
            label="Місто"
            placeholder="Вкажіть місто"
            options={citiesOfUkraine}
            aria-label="Вкажіть місто"
          />
        </Box>
        <Box display="flex" gap={2}>
          <FormInput
            name="password"
            type="password"
            placeholder="6+ символів"
            label="Пароль"
            aria-label="Пароль"
          />
          <FormInput
            name="confirmPassword"
            type="password"
            placeholder="6+ символів"
            label="Підтвердження паролю"
            aria-label="Підтвердження паролю"
          />
        </Box>
        <CheckboxInput
          name="agreeToTerms"
          label={
            <Typography variant="body2">
              Я погоджуюся з{' '}
              <StyledLinkPolicy variant="body2" href="/policy">
                політикою приватності
              </StyledLinkPolicy>{' '}
              даного сайту та даю згоду на обробку моїх персональних даних
              відповідно до чинного законодавства України.
            </Typography>
          }
        />
        <StyledDividerWrapper>
          <Button type="submit" variant="contained" color="primary">
            Створити профіль
          </Button>
        </StyledDividerWrapper>
      </StyledForm>
    </FormProvider>
  );
};

export default Signup;
