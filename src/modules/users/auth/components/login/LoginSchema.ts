import * as yup from "yup";

export const LoginSchema = yup.object({
  email: yup.string()
    .required("Имэйлээ оруулна уу!")
    .email("Имэйл хаяг биш байна!"),
  password: yup.string()
    .required("Нууц үгээ оруулна уу!"),
})
.required();

export type LoginFormData = yup.InferType<typeof LoginSchema>;
