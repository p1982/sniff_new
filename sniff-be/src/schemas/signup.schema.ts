import * as Yup from 'yup';

const containsNameOrEmail = (password: string, name: string, email: string) => {
  const loweredPassword = password.toLowerCase();
  return (
    loweredPassword.includes(name.toLowerCase()) ||
    loweredPassword.includes(email.toLowerCase())
  );
};

export const userSchema = Yup.object().shape({
  firstName: Yup.string()
    .required("Ім'я є обов'язковим")
    .matches(
      /^[А-Яа-яЇїІіЄєҐґ\s'-]+$/,
      "Ім'я має містити тільки кирилицю, пробіли або дефіси",
    )
    .min(2, "Ім'я має містити принаймні 2 символи")
    .max(45, "Ім'я не може перевищувати 45 символів")
    .matches(/^[А-Яа-яЇїІіЄєҐґ]/, "Ім'я повинно починатися з літери"),

  lastName: Yup.string()
    .required("Прізвище є обов'язковим")
    .matches(
      /^[А-Яа-яЇїІіЄєҐґ\s'-]+$/,
      'Прізвище має містити тільки кирилицю, пробіли або дефіси',
    )
    .min(2, 'Прізвище має містити принаймні 2 символи')
    .max(45, 'Прізвище не може перевищувати 45 символів')
    .matches(/^[А-Яа-яЇїІіЄєҐґ]/, 'Прізвище повинно починатися з літери'),

  phone: Yup.string()
    .required("Номер телефону є обов'язковим")
    .matches(
      /^\+380\s?-?\d{2}\s?-?\d{3}\s?-?\d{4}$/,
      'Номер телефону має бути у форматі +380XXXXXXXXX',
    ),

  password: Yup.string()
    .required("Пароль є обов'язковим")
    .min(6, 'Пароль має містити щонайменше 6 символів')
    .max(255, 'Пароль не може перевищувати 255 символів')
    .matches(/[a-zA-Z]/, 'Пароль повинен містити латинські літери')
    .matches(/\d/, 'Пароль повинен містити цифри')
    .test(
      'no-name-email',
      'Пароль не повинен містити ім’я, прізвище, або електронну пошту',
      function (value) {
        const { firstName, lastName, email } = this.parent;
        return (
          !containsNameOrEmail(value, firstName, email) &&
          !containsNameOrEmail(value, lastName, email)
        );
      },
    ),
});
