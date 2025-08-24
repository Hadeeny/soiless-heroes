"use client";

import { signInAction } from "@/app/actions";
import { FormMessage, Message } from "@/components/form-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useActionState, useState, useTransition } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "./ui/form";
import { useRouter } from "next/navigation";
import { Eye, EyeClosed } from "lucide-react";

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100, "Password is too long"),
});

export type TLoginSchema = z.infer<typeof loginSchema>;
const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TLoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isPending, startTransition] = useTransition();

  const router = useRouter();

  function onSubmit(values: TLoginSchema) {
    setError("");
    setSuccess("");
    startTransition(() => {
      signInAction(values).then((data) => {
        if (data?.error) {
          setError(data.error);
        }
        router.push("/protected");
      });
    });
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      //   onSubmit={() => console.log("sumite")}
      className="flex-1 flex flex-col w-full"
    >
      <h1 className="text-2xl font-medium">Sign in</h1>
      <p className="text-sm text-foreground">
        Don't have an account?{" "}
        <Link className="text-foreground font-medium underline" href="/sign-up">
          Sign up
        </Link>
      </p>
      <div className="flex flex-col gap-2 [&>input]:mb-3 mt-8">
        <Label htmlFor="email">Email</Label>
        <Input {...register("email")} placeholder="you@example.com" required />
        {errors.email && (
          <p className="text-sm text-red-400">{errors.email.message}</p>
        )}
        <div className="flex justify-between items-center">
          <Label htmlFor="password">Password</Label>
          <Link
            className="text-xs text-foreground underline"
            href="/forgot-password"
          >
            Forgot Password?
          </Link>
        </div>
        <div className="relative">
          <Input
            type={showPassword ? "text" : "password"}
            {...register("password")}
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

        {errors.password && (
          <p className="text-sm text-red-400">{errors.password.message}</p>
        )}

        <Button disabled={isPending} type="submit">
          Sign in
        </Button>
        {error && <FormMessage message={error} />}
      </div>
    </form>
  );
};

export default LoginForm;
