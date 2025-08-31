'use client';
import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Axios from '@/utils/AxiosInstance';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

const schema = z
    .object({
        oldPassword: z
            .string()
            .nonempty('Old password must be required')
            .min(6, 'password should be greater than 6 characters'),
        newPassword: z
            .string()
            .nonempty('New password must be required')
            .min(6, 'New Password must be at least 6 characters long')
            .max(20, 'Password must not exceed 20 characters')
            .regex(
                /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[@$!%*?&#]).+$/,
                'Password must include uppercase, lowercase, number, and special character',
            ),
        // .refine(
        //     (val) =>
        //         /[A-Z]/.test(val) &&
        //         /[a-z]/.test(val) &&
        //         /[0-9]/.test(val) &&
        //         /[@$!%*?&#]/.test(val),
        //     {
        //         message:
        //             'Password must include uppercase, lowercase, number, and special character',
        //     },
        // ),

        // .regex(/[A-Z]/, 'At least one uppercase letter required')
        // .regex(/[a-z]/, 'At least one lowercase letter required')
        // .regex(/[0-9]/, 'At least one number required')
        // .regex(/[@$!%*?&#]/, 'At least one special character required'),
        confirmPassword: z.string().nonempty('Confirm password must be required'),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
        message: 'Confirm password does not match with new password',
        path: ['confirmPassword'],
    });

type Formfields = z.infer<typeof schema>;

const UpdatePassword = () => {
    const router = useRouter();

    const {
        register,
        handleSubmit,
        setError,
        formState: { isSubmitting, errors },
    } = useForm<Formfields>({ resolver: zodResolver(schema) });

    const submit: SubmitHandler<Formfields> = async (data) => {
        try {
            const res = await Axios.axiosInstance.post('/auth/password/update', data);
            if (res.status == 200) {
                console.log('Password Updated Succes : ===========================', res.data);
                toast.success(res.data?.message);
                setTimeout(() => {
                    router.push('/homepage');
                }, 2000);
            }
        } catch (error: any) {
            const backendError =
                error.response?.data?.error?.message ||
                error.response?.data?.error?.oldPassword ||
                'Something went wrong';
            toast.error(backendError);
            setError('root', {
                message:
                    error.response?.data?.error?.message ||
                    error.response?.data?.error?.oldPassword,
            });
        }
    };
    return (
        <div className="font-sans h-screen flex flex-col items-center ">
            <h1 className="text-4xl font-bold text-center mt-20">Update Password</h1>
            <form
                className="w-7/12 flex flex-col gap-10 p-10 shadow rounded-lg"
                onSubmit={handleSubmit(submit)}
            >
                <span className="flex items-center">
                    <label className="w-1/3">Old Password</label>
                    <div className="relative w-full">
                        <input
                            {...register('oldPassword')}
                            type="password"
                            placeholder="Enter Old Password"
                            className="w-full outline-none border border-gray-500 rounded-lg px-5 py-3 text-sm"
                        />
                        {errors.oldPassword && (
                            <span className="absolute left-0 top-full mt-1 text-xs text-red-500">
                                {errors.oldPassword.message}
                            </span>
                        )}
                    </div>
                </span>
                <span className="flex items-center">
                    <label className="w-1/3">New Password</label>
                    <div className="relative w-full">
                        <input
                            {...register('newPassword')}
                            type="password"
                            placeholder="Enter New Password"
                            className="w-full outline-none border border-gray-500 rounded-lg px-5 py-3 text-sm"
                        />
                        {errors.newPassword && (
                            <span className="absolute left-0 top-full mt-1 text-xs text-red-500">
                                {errors.newPassword.message}
                            </span>
                        )}
                    </div>
                </span>
                <span className="flex items-center">
                    <label className="w-1/3">Confirm Password</label>
                    <div className="relative w-full">
                        <input
                            {...register('confirmPassword')}
                            type="password"
                            placeholder="Confirm Password"
                            className="w-full outline-none border border-gray-500 rounded-lg px-5 py-3 text-sm"
                        />
                        {errors.confirmPassword && (
                            <span className="absolute left-0 top-full mt-1 text-xs text-red-500">
                                {errors.confirmPassword.message}
                            </span>
                        )}
                    </div>
                </span>
                <button
                    className="w-2/3 self-center bg-blue-400 hover:bg-blue-600 hover:scale-[1.02] duration-100 rounded-lg font-semibold py-2 text-white"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Updating...' : 'Update'}
                </button>
                {errors.root && (
                    <span className="absolute left-0 top-full mt-1 text-xs text-red-500">
                        {errors.root.message}
                    </span>
                )}
            </form>
        </div>
    );
};

export default UpdatePassword;
