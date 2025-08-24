"use client";

import { signInAction, signUpAction } from "@/app/actions";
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

export const signupSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100, "Password is too long"),
});

export type TSignupSchema = z.infer<typeof signupSchema>;
const SignupForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TSignupSchema>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isPending, startTransition] = useTransition();

  const router = useRouter();

  function onSubmit(values: TSignupSchema) {
    setError("");
    setSuccess("");
    startTransition(() => {
      signUpAction(values).then((data) => {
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
      <h1 className="text-2xl font-medium">Sign up</h1>
      <p className="text-sm text-foreground">
        Already have an account?{" "}
        <Link className="text-foreground font-medium underline" href="/sign-in">
          Sign in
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
        </div>
        <Input
          type={"password"}
          {...register("password")}
          placeholder="Your password"
          className=""
          required
        />
        {errors.password && (
          <p className="text-sm text-red-400">{errors.password.message}</p>
        )}

        <Button disabled={isPending} type="submit">
          Sign up
        </Button>
        {error && <FormMessage message={error} />}
      </div>
    </form>
  );
};

export default SignupForm;
