"use client";

import Image from "next/image";
import Link from "next/link";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

import { forgotPasswordSchema } from "@/lib/schema/forgot-password-schema";
import type { ForgotPasswordFormValues } from "@/lib/schema/forgot-password-schema";

import { toast } from "sonner";

export default function RightSection() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (data: ForgotPasswordFormValues) => {
    console.log(data);

    toast.success(
      "Email validated successfully. Ready to send password reset link to backend!"
    );
  };

  const onInvalid = () => {
    toast.error("Please check your email");
  }

  return (
    <section className="flex items-center justify-center bg-white px-6 py-12 md:px-12">
      <div className="w-full max-w-lg">

        {/* Logo */}
        <div className="mb-10 flex justify-center">
          <Image
            src="/images/logo.png"
            alt="SafeMarga Logo"
            width={150}
            height={120}
            priority
            className="object-contain"
          />
        </div>

        {/* Heading */}
        <div className="mb-8 text-center">
          <h2 className="text-4xl font-bold text-[#163D2B] md:text-5xl">
            Forgot Password?
          </h2>

          <p className="mt-4 text-base text-[#163D2B] md:text-lg">
            Enter your registered email address to receive a password reset
            link.
          </p>
        </div>

        {/* Forgot Password Form */}
        <form onSubmit={handleSubmit(onSubmit, onInvalid)} className="space-y-5">

          {/* Email */}
          <div>
            <label className="mb-2 block font-medium text-[#163D2B]">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-2xl border border-[#163D2B] px-5 py-4">
              <Mail size={22} className="text-[#163D2B]" />

              <input
                type="email"
                placeholder="Enter your email"
                {...register("email")}
                className="w-full bg-transparent outline-none placeholder:text-gray-400"
              />
            </div>

            {errors.email && (
              <p className="mt-1 text-sm text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Reset Button */}
          <Button
            type="submit"
            className="h-16 w-full rounded-2xl bg-[#163D2B] text-lg font-semibold text-white hover:bg-[#20563D]"
          >
            Send Reset Link
          </Button>

          {/* Back to Login */}
          <p className="pt-2 text-center text-[#163D2B]">
            <Link
              href="/login"
              className="font-semibold text-[#3949AB] hover:underline"
            >
              Back to Login
            </Link>
          </p>

        </form>
      </div>
    </section>
  );
}