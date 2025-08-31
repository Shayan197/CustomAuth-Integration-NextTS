'use client';
import Axios from '@/utils/AxiosInstance';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

interface User {
    createdAt: string;
    email: string;
    firstName: string | null;
    gender: string;
    isActive: boolean;
    lastName: string | null;
    updatedAt: string;
    uuid: string;
}

const Homepage = (): React.JSX.Element => {
    const [data, setData] = useState<User | null>(null);
    const [hide, setHide] = useState(false);
    const [loading, setLoadng] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const router = useRouter();

    const getData = async () => {
        try {
            setLoadng(true);
            const res = await Axios.axiosInstance.get('/auth/me');
            setData(res.data?.data);
        } catch (err: any) {
            console.log('Bad request Error : ', err.response?.message);
            if (err.response) {
                setError(err.response?.message || 'request Failed');
            } else {
                setError(err.response?.message || err.message);
            }
        } finally {
            setLoadng(false);
        }
    };
    React.useEffect(() => {
        getData();
    }, []);
    return (
        <div className="p-10">
            <div className="float-end relative cursor-pointer">
                <span
                    onClick={() => setHide((prev) => !prev)}
                    className="size-12 bg-black block rounded-full mr-16"
                ></span>
                {hide && (
                    <div className={`absolute right-24 bg-gray-200 rounded-lg py-4`}>
                        <p
                            onClick={() => router.push('/editprofile')}
                            className="hover:bg-gray-300 p-1 px-4"
                        >
                            Settings
                        </p>
                        <p
                            onClick={() => router.push('/updatepassword')}
                            className="whitespace-nowrap hover:bg-gray-300 p-1 px-4"
                        >
                            Update Password
                        </p>
                        <p
                            onClick={() => router.push('/')}
                            className="hover:bg-gray-300 p-1 px-4 text-red-600"
                        >
                            Logout
                        </p>
                    </div>
                )}
            </div>
            <h1 className="text-center text-3xl font-bold">
                {loading
                    ? 'Loading...'
                    : error
                      ? `Error: ${error}`
                      : `Welcome Mr ${data?.firstName ?? ''} ${data?.lastName ?? ''}`}
            </h1>

            {!loading && !error && data && (
                <div className="mt-6 space-y-1">
                    <p>Status: {data?.isActive ? 'isActive' : 'Inactive'}</p>
                    <p>User ID: {data?.uuid}</p>
                    <p>User Email: {data?.email}</p>
                    <p>Gender: {data?.gender}</p>
                    <p>Created At: {data?.createdAt}</p>
                    <p>Updated At: {data?.updatedAt}</p>
                </div>
            )}
        </div>
    );
};

export default Homepage;
