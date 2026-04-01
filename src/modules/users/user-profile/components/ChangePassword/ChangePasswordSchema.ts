import * as yup from "yup";

export const ChangePasswordSchema = yup.object({
  password: yup.string()
    .required('Нууц үгээ оруулна уу!'),
  newPassword: yup.string()
    .required('Шинэ нууц үгээ оруулна уу!')
    .notOneOf([yup.ref('password')], 'Шинэ нууц үгээ шинээр хийнэ үү!')
    .matches(RegExp('(?=.{8,})'), 'Дор хаяж 8 тэмдэгт оруулна уу!')
    .matches(RegExp('(?=.*[a-zа-я])'), 'Дор хаяж нэг жижиг үсэг оруулна уу!')
    .matches(RegExp('(?=.*[A-ZА-Я])'), 'Дор хаяж нэг том үсэг оруулна уу!')
    .matches(RegExp('(?=.*[0-9])'), 'Дор хаяж нэг тоо оруулна уу!')
    .matches(RegExp('(?=.*[\!\@\#\$\%\^\&\*\+\-])'), 'Дор хаяж нэг тусгай тэмдэгт оруулна уу!')
  ,confirmPassword: yup.string()
    .required('Шинэ нууц үгээ дахин оруулна уу!')
    .oneOf([yup.ref('newPassword')], 'Шинэ нууц үгээ дахин оруулахдаа буруу оруулсан байна!')
}).required();

export type ChangePasswordFormData = yup.InferType<typeof ChangePasswordSchema>;
