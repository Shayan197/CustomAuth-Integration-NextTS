'use client';
import React from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import UserIcon from '@/assets/svg/components/usericon';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { Email } from '@/store/slices/authslice';
import Axios from '@/utils/AxiosInstance';

type SignupFormData = {
    firstName: string;
    lastName: string;
    gender: GenderEnum;
    email: string;
    password: string;
    confirmPassword: string;
};
enum GenderEnum {
    male = 'male',
    female = 'female',
    other = 'other',
}

const Signup = (): React.JSX.Element => {
    const router = useRouter();
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError,
        watch,
    } = useForm<SignupFormData>();

    const password = watch('password');

    const dispatch = useDispatch();
    const onSubmit: SubmitHandler<SignupFormData> = async (data) => {
        dispatch(Email(data.email));
        try {
            const response = await Axios.axiosInstance.post('auth/signup', data);
            if (response.status === 200 || response.status === 201) {
                router.push('/otp-verify');
            }
        } catch (err: any) {
            setError('root', {
                message:
                    err.response?.data?.error?.message ||
                    'An error occurred during signup. Please try again.',
            });
        }
    };
    return (
        <section className="container mx-auto flex items-center h-screen px-[clamp(12px,64px,16rem)]">
            <div className="flex w-full">
                <div className="rounded-l-2xl flex-2/5 flex flex-col items-center justify-center bg-customYellow/80 px-8 py-15">
                    <div className=" border-2 rounded-full p-5 bg-orange-400/30 mb-3">
                        <UserIcon size={72} />
                    </div>
                    <h1 className="font-medium text-3xl mb-6 text-foreground/70 font-mono">
                        Welcome
                    </h1>
                    <h1 className="font-normal mb-5 font-mono whitespace-nowrap">
                        Already have an account?
                    </h1>
                    <button
                        onClick={() => router.push('/login')}
                        className="hover:bg-black hover:text-white border-2 border-black outline-none px-15 py-2 rounded-lg font-mono"
                    >
                        Login
                    </button>
                </div>
                <div className="rounded-r-2xl flex-3/5 bg-gray-100 px-8 py-15">
                    <h1 className="text-2xl font-semibold text-center font-mono">Signup</h1>
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="flex flex-col gap-5 h-full justify-center"
                    >
                        <div className="flex items-center">
                            <label className="w-1/3 font-semibold text-xs font-mono">
                                First Name
                            </label>
                            <div className="relative flex flex-col flex-1">
                                <input
                                    {...register('firstName', {
                                        required: 'firstname is required',
                                    })}
                                    type="text"
                                    placeholder="first name"
                                    className="border border-gray-300 outline-none rounded-md px-3 py-2"
                                />
                                {errors.firstName && (
                                    <span className="absolute -bottom-4 text-red-500 text-xs">
                                        {errors.firstName.message}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="flex items-center">
                            <label className="w-1/3 font-semibold text-xs font-mono">
                                Last Name
                            </label>
                            <div className="relative flex flex-col flex-1">
                                <input
                                    {...register('lastName', {
                                        required: 'lastname is required',
                                    })}
                                    type="text"
                                    placeholder="last name"
                                    className="border border-gray-300 outline-none rounded-md px-3 py-2"
                                />
                                {errors.lastName && (
                                    <span className="absolute -bottom-4 text-red-500 text-xs">
                                        {errors.lastName.message}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="flex items-center">
                            <label className="w-1/3 font-semibold text-xs font-mono">Gender</label>
                            <div className="relative flex flex-1 justify-around font-mono">
                                <div className="flex items-center gap-1">
                                    <input
                                        {...register('gender', {
                                            required: 'Gender is required',
                                        })}
                                        type="radio"
                                        value="male"
                                    />
                                    <span>Male</span>
                                </div>

                                <div className="flex items-center gap-1">
                                    <input
                                        {...register('gender', {
                                            required: 'Gender is required',
                                        })}
                                        type="radio"
                                        value="female"
                                    />
                                    <span>Female</span>
                                </div>

                                <div className="flex items-center gap-1">
                                    <input
                                        {...register('gender', {
                                            required: 'Gender is required',
                                        })}
                                        type="radio"
                                        value="other"
                                    />
                                    <span>Other</span>
                                </div>

                                {errors.gender && (
                                    <span className="absolute left-0 -bottom-4 text-red-500 text-xs">
                                        {errors.gender.message}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="flex items-center">
                            <label className="w-1/3 font-semibold text-xs font-mono">Email</label>
                            <div className="relative flex flex-col flex-1">
                                <input
                                    {...register('email', {
                                        required: 'email is required',
                                        pattern: {
                                            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                            message: 'Invalid email format',
                                        },
                                    })}
                                    type="text"
                                    placeholder="email"
                                    className="border border-gray-300 outline-none rounded-md px-3 py-2"
                                />
                                {errors.email && (
                                    <span className="absolute -bottom-4 text-red-500 text-xs">
                                        {errors.email.message}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="flex items-center">
                            <label className="w-1/3 font-semibold text-xs font-mono">
                                Password
                            </label>
                            <div className="relative flex flex-col flex-1">
                                <input
                                    {...register('password', {
                                        required: { value: true, message: 'Password is required' },
                                        minLength: {
                                            value: 6,
                                            message: 'Password must be at least 6 characters',
                                        },
                                        maxLength: {
                                            value: 20,
                                            message: 'Password must not exceed 20 characters',
                                        },
                                        pattern: {
                                            value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{6,20}$/,
                                            message:
                                                'Password must be 6-20 characters and include at least one uppercase, one lowercase, one number, and one special character',
                                        },
                                    })}
                                    type="password"
                                    placeholder="password"
                                    className="border border-gray-300 outline-none rounded-md px-3 py-2 flex-1"
                                />
                                {errors.password && (
                                    <span className="absolute -bottom-4 text-red-500 text-xs">
                                        {errors.password.message}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="flex items-center">
                            <label className="w-1/3 font-semibold text-xs font-mono">
                                Confirm Password
                            </label>
                            <div className="relative flex flex-col flex-1">
                                <input
                                    {...register('confirmPassword', {
                                        required: 'Confirm password is required',
                                        validate: (value) =>
                                            value === password || 'Passwords do not match',
                                    })}
                                    type="password"
                                    placeholder="confirm password"
                                    className="border border-gray-300 outline-none rounded-md px-3 py-2 flex-1"
                                />
                                {errors.confirmPassword && (
                                    <span className="absolute -bottom-4 text-red-500 text-xs">
                                        {errors.confirmPassword.message}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="flex justify-end">
                            <button
                                className="bg-[#68e3c4] text-white px-15 py-2 rounded-lg hover:scale-[1.02] duration-200"
                                type="submit"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? 'Loading ..' : 'Signup'}
                            </button>
                        </div>
                        {errors.root && <p className="text-red-500 mt-2">{errors.root.message}</p>}
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Signup;
