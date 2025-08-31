'use client';
import { RootState } from '@/store/store';
import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import Axios from '@/utils/AxiosInstance';
import toast from 'react-hot-toast';

type Inputs = {
    otp: string[];
};

const OtpVerification = (): React.JSX.Element => {
    // const email = 'sdhasdashdgsjhdgakj';
    const email = useSelector((state: RootState) => state.auth.Email);
    const router = useRouter();
    const [failedAttempts, setFailedAttempts] = useState<number>(0);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError,
    } = useForm<Inputs>();

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        const otp = Number(data.otp.join(''));

        try {
            const response = await Axios.axiosInstance.post('/auth/otp-verify', { otp, email });
            const accessToken = response.data?.data?.accessToken;
            const refreshToken = response.data?.data?.refreshToken;
            if (response.status === 200 && refreshToken && accessToken) {
                localStorage.setItem('accessToken', accessToken);
                localStorage.setItem('refreshToken', refreshToken);
                router.push('/homepage');
            } else {
                console.log('Access & refresh token not found in response');
            }
        } catch (error: any) {
            if (error.response) {
                setFailedAttempts((prev) => prev + 1);
                setError('root', {
                    type: 'manual',
                    message:
                        error.response?.data?.error?.otp ||
                        error.response?.data?.error?.email ||
                        error.response?.data?.error?.message ||
                        'Something went wrong',
                });
            }
        }
    };

    const resendOtp = async () => {
        try {
            const res = await Axios.axiosInstance.post('/auth/otp-resend', { email });
            if (res.status == 200) {
                toast.success(`Email send successfully to this email ${email}`);
                console.log(res.data);
            }
        } catch (error: any) {
            console.log('RESEND OTP ======================= :', error.response?.data);
            toast.error(error.response?.data?.error?.message);
        }
    };

    // Safe email masking
    const maskEmail = (email: string | null) => {
        if (!email) return '';
        const [name, domain] = email.split('@');
        if (!name || !domain) return email;
        const visible = name.slice(0, 2);
        return `${visible}***@${domain}`;
    };

    const maskedEmail = maskEmail(email);

    return (
        <div className="w-screen h-screen flex justify-center items-center bg-gray-100">
            <div className="text-gray-200 text-center flex flex-col gap-6 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 p-10 rounded-2xl">
                <h1 className="font-semibold text-2xl">Verify Code</h1>
                <p className="text-sm">
                    Please enter the code we just sent to{' '}
                    <span className="font-mono">{maskedEmail}</span>
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 relative">
                    {/* OTP Inputs */}
                    <div className="flex justify-center gap-3">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <input
                                key={i}
                                aria-label={`otp-${i}`}
                                {...register(`otp.${i}`, {
                                    required: true,
                                })}
                                type="text"
                                maxLength={1}
                                className="outline-none border border-gray-600 bg-gray-800 text-white size-12 rounded-xl text-center font-mono text-xl focus:ring-2 focus:ring-amber-400"
                                // onChange={(e) => {
                                //     if (e.target.value && i < 5) {
                                //         const next = document.querySelector<HTMLInputElement>(
                                //             `input[aria-label="otp-${i + 1}"]`,
                                //         );
                                //         next?.focus();
                                //     }
                                // }}
                                // onKeyDown={(e) => {
                                //     if (e.key === 'Backspace' && !e.currentTarget.value && i > 0) {
                                //         const prev = document.querySelector<HTMLInputElement>(
                                //             `input[aria-label="otp-${i - 1}"]`,
                                //         );
                                //         prev?.focus();
                                //     }
                                // }}
                            />
                        ))}
                    </div>

                    {errors.otp && (
                        <span className="text-red-400 text-xs self-start">
                            All 6 digits are required
                        </span>
                    )}

                    {/* Resend section */}
                    <div className="flex items-center justify-center gap-2 mt-2 text-sm">
                        <p>Did not receive the code?</p>
                        <button
                            disabled={failedAttempts < 2}
                            onClick={resendOtp}
                            type="button"
                            className={`${failedAttempts < 2 ? 'text-gray-500 cursor-not-allowed' : 'text-amber-400 hover:underline cursor-pointer'}`}
                        >
                            Resend
                        </button>
                    </div>

                    {/* Verify Button */}
                    <button
                        disabled={isSubmitting}
                        type="submit"
                        className="cursor-pointer bg-amber-400 hover:bg-amber-500 text-white py-2 rounded-lg font-semibold mt-3"
                    >
                        {isSubmitting ? 'Verifying..' : 'Verify'}
                    </button>
                    {errors.root && (
                        <span className="text-red-400 text-xs text-center mt-2">
                            {errors.root.message}
                        </span>
                    )}
                </form>
            </div>
        </div>
    );
};

export default OtpVerification;
