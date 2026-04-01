'use client'
import React, { useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { ForgotPasswordFormData, ForgotPasswordSchema } from './ForgotPasswordSchema';
import { yupResolver } from '@hookform/resolvers/yup';
import { Loader2 } from 'lucide-react';
import { forgotPassword } from '../../apis';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import ErrorToast from '@/components/error-toast';

interface IProps {
  onEmailSent: () => void
}

const ForgotPasswordForm: React.FC<IProps> = ({ onEmailSent }) => {
  const [isLoading, setIsLoading] = useState(false);
  const { handleSubmit, register, formState: { errors } } = useForm<ForgotPasswordFormData>({ resolver: yupResolver(ForgotPasswordSchema) });

  const onSubmit: SubmitHandler<ForgotPasswordFormData> = async (data) => {
    try {
      setIsLoading(true)
      await forgotPassword(data.email);
      onEmailSent()
    } catch (error) { ErrorToast(error) }
    finally { setIsLoading(false) }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-2">
        <div className="space-y-2">
          <Input type='email' {...register("email")} placeholder='Имэйл' disabled={isLoading} />
          <p className='pl-3 text-xs text-red-400'>{errors.email?.message}</p>
        </div>
        <Button type='submit' disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Илгээх
        </Button>
      </div>
    </form>
  )
}

export default ForgotPasswordForm
