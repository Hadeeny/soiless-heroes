"use client";
import React, { InputHTMLAttributes, useState } from "react";
import { Input } from "./ui/input";
import { Eye, EyeClosed } from "lucide-react";

const TogglePassword = ({ name }: InputHTMLAttributes<HTMLInputElement>) => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="relative">
      <Input
        type={showPassword ? "text" : "password"}
        name={name}
        placeholder="Your password"
        className=""
        required
      />
      <div
        onClick={() => setShowPassword(!showPassword)}
        className="absolute cursor-pointer top-2.5 right-1 rounded-lg"
      >
        {showPassword ? <EyeClosed size={20} /> : <Eye size={20} />}
      </div>
    </div>
  );
};

export default TogglePassword;
