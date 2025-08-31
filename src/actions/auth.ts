// // server action (auth.ts)
// 'use server';
// import { cookies } from 'next/headers';
// import { login } from '@/services/authServices';
// import { setAccessToken } from '@/store/slices/authslice';
// import store from '@/store/store';

// export async function authenticateUser(data: { email: string; password: string }) {
//     try {
//         const response = await login(JSON.stringify(data));
//         if (response.status === 200) {
//             const { accessToken, refreshToken } = response.data.data;

//             // ✅ Refresh token -> Secure cookie
//             cookies().set('refreshToken', refreshToken, {
//                 httpOnly: true,
//                 secure: true,
//                 path: '/',
//                 maxAge: 60 * 60 * 24 * 30, // 30 days
//             });

//             // ✅ Access token -> Redux store (memory)
//             store.dispatch(setAccessToken(accessToken));

//             return { success: true };
//         }
//     } catch (err) {
//         return { success: false, message: 'Login failed' };
//     }
// }
