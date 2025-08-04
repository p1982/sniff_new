import * as yup from 'yup';
import { InferType } from 'yup';

export const schemaSignin = yup.object().shape({
  email: yup
    .string()
    .email('Невірний формат email')
    .required("Email обов'язковий"),
  password: yup
    .string()
    .required("Пароль обов'язковий")
    .min(6, 'Пароль має містити принаймні 6 символів')
    .max(255, 'Пароль може містити максимум 255 символів')
    .matches(/[A-Za-z]/, 'Пароль має містити латинські літери')
    .matches(/\d/, 'Пароль має містити цифри'),
});

export type SigninSchema = InferType<typeof schemaSignin>;
