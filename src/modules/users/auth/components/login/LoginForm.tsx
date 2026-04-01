'use client'
import React, { useState } from 'react'
import { useForm, SubmitHandler } from "react-hook-form"
import { yupResolver } from '@hookform/resolvers/yup';
import { LoginFormData, LoginSchema } from './LoginSchema';
import { Loader2 } from 'lucide-react';
import { getSession, signIn } from 'next-auth/react';
import { toast } from '@/components/ui/use-toast';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import ErrorToast from '@/components/error-toast';

interface IProps {
  onLogged: (isOTP: boolean) => void
}

const LoginForm: React.FC<IProps> = ({ onLogged }) => {
  const [ isLoading, setIsLoading ] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>({ resolver: yupResolver(LoginSchema) })

  const onSubmit: SubmitHandler<LoginFormData> = async (data) => {
    try {
      setIsLoading(true)
      const result = await signIn('credentials', {
        email: data.email,
        password: data.password,
        redirect: false
      })

      if (result?.error) {
        toast({
          title: "Алдаа",
          description: result.error,
          variant: "destructive"
        })
        return
      }

      const session = await getSession()
      onLogged(session?.user.isOTP ?? false)
    } catch (error) { ErrorToast(error) }
    finally { setIsLoading(false) }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col gap-1">
        <div>
          <Input type='email' {...register("email")} placeholder='Имэйл' disabled={isLoading} />
          <p className='pl-3 pt-2 text-xs text-red-400'>{errors.email?.message}</p>
        </div>
        <div>
          <Input type='password' {...register("password")} placeholder='Нууц үг' disabled={isLoading} />
          <p className='pl-3 pt-2 text-xs text-red-400'>{errors.password?.message}</p>
        </div>
        <Button type='submit' disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Нэвтрэх
        </Button>
      </div>
    </form>
  )
}

export default LoginForm
