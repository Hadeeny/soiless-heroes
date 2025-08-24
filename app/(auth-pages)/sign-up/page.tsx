import { signUpAction } from "@/app/actions";
import { FormMessage, Message } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { SmtpMessage } from "../smtp-message";
import TogglePassword from "@/components/toggle-password";
import SignupForm from "@/components/signup-form";

export default async function Signup() {
  return <SignupForm />;
}
