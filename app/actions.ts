"use server";

import { encodedRedirect } from "@/utils/utils";
import { createClient } from "@/utils/supabase/server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { TFormSchema } from "@/components/new-gig-form";
import { z } from "zod";
import { loginSchema, TLoginSchema } from "@/components/login-form";
import { TSignupSchema } from "@/components/signup-form";

const formSchema = z.object({
  companyName: z.string(),
  jobDescription: z.string(),
  name: z.string(),
  reward: z.string(),
});

export const createGig = async (values: TFormSchema) => {
  const validatedFields = formSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid Field" };
  }

  const { companyName, jobDescription, name, reward } = validatedFields.data;

  // const name = formData.get('name')?.toString()
  // const name = formData.get("name")?.toString() as string;
  // const companyName = formData.get("companyName")?.toString() as string;
  // const reward = formData.get("reward")?.toString() as string;
  // const jobDescription = formData.get("jobDescription")?.toString() as string;

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return;
  }

  const createdGig = await db.gig.create({
    data: {
      name,
      companyName,
      reward,
      jobDescription,
      authorId: user?.id,
    },
  });
  if (!createdGig) {
    return { error: "something went wrong" };
  }

  return { success: "Gig created successfully" };
};

export const signUpAction = async (values: TSignupSchema) => {
  const { email, password } = values;
  const supabase = await createClient();
  const origin = (await headers()).get("origin");

  if (!email || !password) {
    return {
      error: "Email and Password are required",
    };
  }

  const { error, data: spData } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/callback`,
    },
  });

  // check if user data already exists on prisa db

  const userExists = await db.user.findUnique({
    where: {
      id: spData.user?.id,
    },
  });

  // add user to the prisma db

  if (!userExists) {
    await db.user.create({
      data: {
        id: spData.user?.id,
        email: spData.user?.email || "",
      },
    });
  }

  if (error) {
    console.error(error.code + " " + error.message);
    return { error: error.message };
  } else {
    {
      message: "Signed up successfully";
    }
  }
};

export const signInAction = async (values: TLoginSchema) => {
  // const validatedFields = loginSchema.safeParse(values);
  // const validatedFields = loginSchema.safeParse(values);

  // if (!validatedFields.success) {
  //   return { error: "Invalid Field" };
  // }

  const { password, email } = values;

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: error.message };
    // return
  }

  return {
    success: "Login Successful",
  };
};

export const forgotPasswordAction = async (formData: FormData) => {
  const email = formData.get("email")?.toString();
  const supabase = await createClient();
  const origin = (await headers()).get("origin");
  const callbackUrl = formData.get("callbackUrl")?.toString();

  if (!email) {
    return encodedRedirect("error", "/forgot-password", "Email is required");
  }

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/auth/callback?redirect_to=/protected/reset-password`,
  });

  if (error) {
    console.error(error.message);
    return encodedRedirect(
      "error",
      "/forgot-password",
      "Could not reset password"
    );
  }

  if (callbackUrl) {
    return redirect(callbackUrl);
  }

  return encodedRedirect(
    "success",
    "/forgot-password",
    "Check your email for a link to reset your password."
  );
};

export const resetPasswordAction = async (formData: FormData) => {
  const supabase = await createClient();

  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  if (!password || !confirmPassword) {
    encodedRedirect(
      "error",
      "/protected/reset-password",
      "Password and confirm password are required"
    );
  }

  if (password !== confirmPassword) {
    encodedRedirect(
      "error",
      "/protected/reset-password",
      "Passwords do not match"
    );
  }

  const { error } = await supabase.auth.updateUser({
    password: password,
  });

  if (error) {
    encodedRedirect(
      "error",
      "/protected/reset-password",
      "Password update failed"
    );
  }

  encodedRedirect("success", "/protected/reset-password", "Password updated");
};

export const signOutAction = async () => {
  const supabase = await createClient();
  await supabase.auth.signOut();
  return redirect("/sign-in");
};
