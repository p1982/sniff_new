import * as yup from 'yup';
import { InferType } from 'yup';

export const schemaSignup = yup.object().shape({
  organizationStatus: yup.string(),
  firstName: yup
    .string()
    .required("Ім'я обов'язкове")
    .matches(/^[А-Яа-яЇїІіЄєҐґ\s-]+$/, 'Тільки кирилиця, пробіли і дефіси')
    .min(2, "Ім'я має містити принаймні 2 символи")
    .max(45, "Ім'я може містити максимум 45 символів"),
  lastName: yup
    .string()
    .required("Прізвище обов'язкове")
    .matches(/^[А-Яа-яЇїІіЄєҐґ\s-]+$/, 'Тільки кирилиця, пробіли і дефіси')
    .min(2, 'Прізвище має містити принаймні 2 символи')
    .max(45, 'Прізвище може містити максимум 45 символів'),
  organization: yup.string(),
  email: yup
    .string()
    .email('Невірний формат email')
    .required("Email обов'язковий"),
  city: yup.string().required("Місто обов'язкове"),
  phone: yup
    .string()
    .required("Телефон обов'язковий")
    .matches(
      /^\+380 \(\d{2}\) \d{3}-\d{2}-\d{2}$/,
      'Номер повинен бути у форматі +380 (XX) XXX-XX-XX',
    ),
  password: yup
    .string()
    .required("Пароль обов'язковий")
    .min(6, 'Пароль має містити принаймні 6 символів')
    .max(255, 'Пароль може містити максимум 255 символів')
    .matches(/[A-Za-z]/, 'Пароль має містити латинські літери')
    .matches(/\d/, 'Пароль має містити цифри')
    .notOneOf(
      [yup.ref('firstName'), yup.ref('lastName')],
      "Пароль не повинен містити ваше ім'я чи прізвище",
    ),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Паролі мають збігатися')
    .required("Підтвердження паролю обов'язкове"),
  agreeToTerms: yup
    .boolean()
    .oneOf(
      [true],
      'Погодження з політикою приватності данного сайту є обов’язковим.',
    ),
});

export type SignupSchema = InferType<typeof schemaSignup>;
