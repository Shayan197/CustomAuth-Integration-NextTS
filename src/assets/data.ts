enum GenderEnum {
    male = 'male',
    female = 'female',
    other = 'other',
}

type SignupFormData = {
    firstname: string;
    lastname: string;
    gender: GenderEnum;
    email: string;
    password: string;
    confirmPassword: string;
    otp: number;
};
type InputField = {
    type: string;
    placeholder: string;
    name?: string;
};

export const inputMembers: Record<keyof SignupFormData, InputField> = {
    firstname: { name: 'firstname', type: 'text', placeholder: 'First Name' },
    lastname: { name: 'lastname', type: 'text', placeholder: 'Last Name' },
    gender: { name: 'gender', type: 'radio', placeholder: 'Select Gender' },
    email: { name: 'email', type: 'email', placeholder: 'Enter Email' },
    password: { name: 'password', type: 'password', placeholder: 'Enter Password' },
    confirmPassword: { name: 'confirmPassword', type: 'password', placeholder: 'Confirm Password' },
    otp: { name: 'otp', type: 'number', placeholder: 'Enter OTP' },
};
// type InputConfig = {
//     type: string;
//     placeholder: string;
//     validation: {
//         required: boolean | string;
//         validate?: (value: string) => true | string;
//     };
// };

// export const inputMembers: Record<string, InputConfig> = {
//     firstName: {
//         type: 'text',
//         placeholder: 'firstname',
//         validation: {
//             required: true,
//             validate: (value) => {
//                 if (value.trim() === '') {
//                     return 'Firstname is required';
//                 }
//                 return true;
//             },
//         },
//     },
//     lastName: {
//         type: 'text',
//         placeholder: 'lastname',
//         validation: {
//             required: true,
//             validate: (value) => {
//                 if (value.trim() === '') {
//                     return 'Lastname is required';
//                 }
//                 return true;
//             },
//         },
//     },
//     gender: {
//         type: 'radio',
//     },
// };
