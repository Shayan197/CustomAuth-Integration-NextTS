'use client';
import React from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import UserIcon from '@/assets/svg/components/usericon';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Axios from '@/utils/AxiosInstance';
import { toast } from 'react-hot-toast';
// import { authenticateUser } from '@/actions/auth';

const Login = () => {
    const router = useRouter();

    type LoginFormData = {
        email: string;
        password: string;
    };
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError,
    } = useForm<LoginFormData>();

    const onSubmit: SubmitHandler<LoginFormData> = async (data) => {
        try {
            const response = await Axios.axiosInstance.post('/auth/login', data);
            if (response.status === 200) {
                // console.log('Login successful', response.data);
                const accessToken = response.data?.data?.accessToken;
                const refreshToken = response.data?.data?.refreshToken;
                if (accessToken && refreshToken) {
                    localStorage.setItem('accessToken', accessToken);
                    localStorage.setItem('refreshToken', refreshToken);
                } else {
                    console.error('Access token not found in response');
                }
                router.push('/homepage');
            }
        } catch (error: any) {
            if (error.response) {
                setError('root', {
                    type: 'manual',
                    message: error.response?.data?.error?.message || 'Login failed',
                });
                console.error('Login Error : ', error.response.data.error.message);
            } else {
                setError('root', {
                    type: 'manual',
                    message: 'An unexpected error occurred. Please try again later.',
                });
                console.error('Login Error : ', error.message);
            }
        }
    };
    // toast.promise(authenticateUser(data), {
    //     loading: 'Checking credentials...',
    //     success: (res) => {
    //         router.push('/homepage');
    //         return 'Login successful!';
    //     },
    //     error: (err) => {
    //         setError('root', {
    //             type: 'manual',
    //             message: err?.message || 'Login failed',
    //         });
    //         return err?.message || 'Login failed';
    //     },
    // });
    return (
        <section className="container mx-auto flex items-center h-screen px-[clamp(12px,64px,16rem)]">
            <div className="flex w-full">
                <div className="flex-2/5 flex flex-col items-center justify-center bg-customYellow/80 px-8 py-15">
                    <div className=" border-2 rounded-full p-5 bg-orange-400/30 mb-3">
                        <UserIcon size={72} />
                    </div>
                    <h1 className="font-medium text-3xl mb-6 text-foreground/70 font-mono">
                        Welcome Back!
                    </h1>
                    <h1 className="font-normal font-mono whitespace-nowrap">
                        Don't have an account?
                    </h1>
                    <h1 className="font-normal mb-5 text-xs font-mono whitespace-nowrap">
                        Forget your password?{' '}
                        <Link className="underline" href="/forgetpassword">
                            forget password
                        </Link>
                    </h1>
                    <button
                        onClick={() => router.push('/signup')}
                        className="hover:bg-black hover:text-white border-2 border-black outline-none  px-15 py-2 rounded-lg"
                    >
                        Register
                    </button>
                </div>
                <div className="flex-3/5 bg-gray-100 px-8 py-15">
                    <h1 className="text-2xl font-semibold text-center font-mono">Login</h1>
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="flex flex-col gap-5 h-full justify-center"
                    >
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
                        <div className="flex justify-end">
                            <button
                                className="bg-[#68e3c4] text-white px-15 py-2 rounded-lg hover:scale-[1.02] duration-200"
                                type="submit"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? 'Loading ..' : 'Login'}
                            </button>
                        </div>
                        {errors.root && (
                            <span className="text-red-500 text-xs">{errors.root.message}</span>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Login;
