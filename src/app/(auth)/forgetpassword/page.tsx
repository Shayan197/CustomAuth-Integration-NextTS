'use client';
import React from 'react';
import LockIcon from '@/assets/svg/components/lock';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, SubmitHandler } from 'react-hook-form';
import Axios from '@/utils/AxiosInstance';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { Email } from '@/store/slices/authslice';

const schema = z.object({
    email: z
        .string()
        .nonempty('Email is required')
        .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'invalid email formet'),
});

type Formfields = z.infer<typeof schema>;

const ForgetPassword = () => {
    const router = useRouter();
    const dispatch = useDispatch();

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm<Formfields>({ resolver: zodResolver(schema) });

    const submit: SubmitHandler<Formfields> = async (data) => {
        dispatch(Email(data.email));
        try {
            const res = await Axios.axiosInstance.post('/auth/password/forgot', data);
            if (res.status == 200) {
                toast.success('Email successfully verified');
                router.push('/otp-verify');
                console.log('FORGET +++++++++++++ :', res.data);
            }
        } catch (error: any) {
            setError('root', {
                message:
                    error.response?.data?.error?.email ||
                    error.response?.data?.error?.message ||
                    error.message,
            });
        }
    };

    return (
        <div className="font-sans flex justify-center items-center bg-gray-100 h-screen">
            <form
                onSubmit={handleSubmit(submit)}
                className="w-8/12 shadow py-10 px-16 bg-white rounded-2xl flex flex-col"
            >
                <div className="flex justify-center mb-6">
                    <div className="text-center bg-customJamni size-16 flex justify-center items-center rounded-full ">
                        <LockIcon color="white" size={48} />
                    </div>
                </div>
                <h1 className="text-2xl font-semibold text-center mb-1">Forget Your Password?</h1>
                <h1 className="text-center mb-5">Enter your email to reset it!</h1>
                <div className="flex flex-col gap-1 mb-6 relative">
                    <label className=""> Email</label>
                    <input
                        {...register('email')}
                        type="email"
                        placeholder="Enter your email"
                        className="outline-none px-4 py-2 border border-gray-300 rounded-lg"
                    />
                    {errors.email && (
                        <span className="absolute top-full mt-1 text-xs text-red-400">
                            {errors.email.message}
                        </span>
                    )}
                </div>
                <button
                    disabled={isSubmitting}
                    type="submit"
                    className="bg-customJamni text-white py-2 rounded-lg cursor-pointer hover:scale-[1.01] duration-100"
                >
                    {isSubmitting ? 'Confirmimg...' : 'Confirm'}
                </button>
                {errors.root && (
                    <span className="text-xs text-red-400 mt-1">{errors.root.message}</span>
                )}
            </form>
        </div>
    );
};

export default ForgetPassword;
