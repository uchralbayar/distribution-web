import * as yup from "yup";

export const ForgotPasswordSchema = yup.object({
  email: yup.string()
    .required("Имэйлээ оруулна уу!")
    .email("Имэйл хаяг биш байна!")
})
.required();

export type ForgotPasswordFormData = yup.InferType<typeof ForgotPasswordSchema>;
