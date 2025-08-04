'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, FormProvider } from 'react-hook-form';
import { Button, Typography } from '@mui/material';
import { yupResolver } from '@hookform/resolvers/yup';
import { FormInput } from '../Input';
import { schemaSignin } from './validationSchema';
import { useAppDispatch } from '../../store/hooks';
import { StyledAlert, StyledDividerWrapper, StyledForm } from './styled';
import { signin } from '../../store/slices/sessionSlice';
import { SigninPayload } from '../../types';

const Signin = () => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const router = useRouter();
  const dispatch = useAppDispatch();
  const formProps = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver: yupResolver(schemaSignin),
  });

  const onSubmit = async (data: SigninPayload) => {
    const res = await dispatch(signin(data));
    if (res.meta.requestStatus === 'rejected') {
      const payload = res.payload as string;
      if (payload) {
        setErrorMessage(payload);
      }
    } else {
      router.push('/');
    }
  };

  return (
    <FormProvider {...formProps}>
      <StyledForm onSubmit={formProps.handleSubmit((data) => onSubmit(data))}>
        <Typography variant="h2">Вітаємо у SNIFF!</Typography>
        {errorMessage && (
          <StyledAlert severity="error">{errorMessage}</StyledAlert>
        )}
        <FormInput
          name="email"
          placeholder="Вкажіть email-адреса"
          label="Email-адреса"
        />
        <FormInput
          name="password"
          type="password"
          placeholder="Введіть пароль"
          label="Пароль"
        />
        <StyledDividerWrapper>
          <Button type="submit" variant="contained" color="primary">
            Увійти
          </Button>
        </StyledDividerWrapper>
      </StyledForm>
    </FormProvider>
  );
};

export default Signin;
