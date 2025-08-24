"use client";
// import React, { startTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { createGig } from "@/app/actions";
import { useFormStatus } from "react-dom";
import { SubmitButton } from "./submit-button";
import { Label } from "./ui/label";
import { useState, useTransition } from "react";

export const formSchema = z.object({
  name: z.string().min(2).max(50),
  companyName: z.string().min(2),
  jobDescription: z.string().min(2),
  reward: z.string(),
});

export type TFormSchema = z.infer<typeof formSchema>;

const NewGigForm = () => {
  const form = useForm<TFormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      companyName: "",
      jobDescription: "",
      reward: "",
    },
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isPending, startTransition] = useTransition();

  function onSubmit(values: TFormSchema) {
    setError("");
    setSuccess("");
    startTransition(() => {
      createGig(values).then((data) => {
        if (data?.error) {
          setError(data.error);
        }
      });
    });
  }

  return (
    <Form {...form}>
      {/* <Toaster /> */}
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-8 border-slate-300 dark:bg-slate-900 bg-slate-300 rounded-2xl border-2 px-40 py-20 mx-auto"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem className="">
              <FormLabel>full name</FormLabel>
              <FormControl>
                <Input className="rounded-lg border-1" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="companyName"
          render={({ field }) => (
            <FormItem className="">
              <FormLabel>Company name</FormLabel>
              <FormControl>
                <Input className="rounded-lg border-1" {...field} />
              </FormControl>
              <FormDescription>Describe the details of the job</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="jobDescription"
          render={({ field }) => (
            <FormItem className="">
              <FormLabel>Job description</FormLabel>
              <FormControl>
                <Input className="rounded-lg border-1" {...field} />
              </FormControl>
              <FormDescription>Describe the details of the job</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="reward"
          render={({ field }) => (
            <FormItem className="">
              <FormLabel>Reward</FormLabel>
              <FormControl>
                <Input className="rounded-lg border-1" {...field} />
              </FormControl>
              <FormDescription>
                What is the remuneration involved
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        {error && <p>{error}</p>}
        {success && <p>{success}</p>}
        <Button disabled={isPending} className="w-40" type="submit">
          Submit
        </Button>
      </form>
    </Form>
  );
};

export default NewGigForm;
