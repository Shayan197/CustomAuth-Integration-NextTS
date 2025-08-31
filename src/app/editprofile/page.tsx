'use client';
import Axios from '@/utils/AxiosInstance';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';

type EditFields = {
    firstName: string;
    lastName: string;
    email: string;
};

const EditProfile = () => {
    const router = useRouter();
    const [success, setSuccess] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError,
    } = useForm<EditFields>();

    const submit: SubmitHandler<EditFields> = async (data) => {
        try {
            const res = await Axios.axiosInstance.patch('/auth/me', data);
            if (res.status == 200) {
                setSuccess(true);
                setTimeout(() => {
                    router.push('/homepage');
                }, 2000);
            }
        } catch (error: any) {
            setError('root', {
                message: error.res.message || 'something went wrong',
            });
        }
    };

    return (
        <div className="flex flex-col justify-center items-center h-screen font-sans">
            <h1 className="text-4xl font-bold absolute left-10 top-10">Settings</h1>
            {success ? (
                <div className="text-4xl font-semibold">Your name is successfully updated</div>
            ) : (
                <form
                    onSubmit={handleSubmit(submit)}
                    className="w-full max-w-2xl p-8 rounded-lg shadow"
                >
                    <h1 className="text-2xl font-bold mb-6 text-center">Edit Profile</h1>
                    {/* First Name */}
                    <div className="flex items-center mb-10">
                        <label className="text-lg w-1/3 font-sans">First Name</label>
                        <div className="flex-1 relative">
                            <input
                                {...register('firstName', { required: 'First Name is required' })}
                                type="text"
                                placeholder="First name"
                                className="outline-none border px-4 py-2 rounded-lg font-sans w-full"
                            />
                            {errors.firstName && (
                                <p className="absolute text-xs text-red-600 mt-1">
                                    {errors.firstName.message}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Last Name */}
                    <div className="flex items-center mb-10">
                        <label className="text-lg w-1/3 font-sans">Last Name</label>
                        <div className="flex-1 relative">
                            <input
                                {...register('lastName', { required: 'Last Name is required' })}
                                type="text"
                                placeholder="Last name"
                                className="outline-none border px-4 py-2 rounded-lg font-sans w-full"
                            />
                            {errors.lastName && (
                                <p className="absolute text-xs text-red-600 mt-1">
                                    {errors.lastName.message}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-center mb-10">
                        <label className="text-lg w-1/3 font-sans">Email</label>
                        <div className="flex-1 relative">
                            <input
                                {...register('email', {
                                    required: 'Email is required',
                                    pattern: {
                                        value: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                                        message: 'Invalid email pattern',
                                    },
                                })}
                                type="email"
                                placeholder="Enter email"
                                className="outline-none border px-4 py-2 rounded-lg font-sans w-full"
                            />
                            {errors.email && (
                                <p className="absolute text-xs text-red-600 mt-1">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        disabled={isSubmitting}
                        type="submit"
                        className="bg-blue-500 hover:bg-blue-600 hover:scale-[1.05] duration-150 w-full py-2 text-lg rounded-lg text-white font-sans mt-6"
                    >
                        {isSubmitting ? 'Saving...' : 'Save'}
                    </button>
                    {errors.root && (
                        <p className="text-xs text-red-600 mt-1">{errors.root.message}</p>
                    )}
                </form>
            )}
        </div>
    );
};

export default EditProfile;
