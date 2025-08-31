import React from 'react';

type InputField = {
    type: string;
    placeholder: string;
    name: string;
};

const Input = ({ type, placeholder, name }: InputField): React.JSX.Element => {
    return (
        <input
            type={type}
            placeholder={placeholder}
            name={name}
            className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
    );
};

export default Input;
