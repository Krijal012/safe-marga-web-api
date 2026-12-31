"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  loginSchema,
  type LoginFormValues,
} from "@/lib/schema/login-schema";

import { Button } from "@/components/ui/button";

import { Mail, LockKeyhole, Eye, EyeOff } from "lucide-react";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function RightSection() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const router = useRouter();

  const onSubmit = (data: LoginFormValues) => {
    console.log(data);

    toast.success("Login form validated successfully!");

    router.push("/dashboard");
  };

  const onInvalid = () => {
    toast.error("Please check your email and password");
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
            Welcome Back
          </h2>

          <p className="mt-4 text-base text-[#163D2B] md:text-lg">
            Sign in to monitor landslide risks and stay informed.
          </p>
        </div>

        {/* Login Form */}
        <form
          onSubmit={handleSubmit(onSubmit, onInvalid)}
          className="space-y-5"
        >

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

          {/* Password */}
          <div>
            <label className="mb-2 block font-medium text-[#163D2B]">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-2xl border border-[#163D2B] px-5 py-4">
              <LockKeyhole size={22} className="text-[#163D2B]" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                {...register("password")}
                className="w-full bg-transparent outline-none placeholder:text-gray-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-[#163D2B]"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <Eye size={22} />
                ) : (
                  <EyeOff size={22} />
                )}
              </button>
            </div>

            {errors.password && (
              <p className="mt-1 text-sm text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Remember Me and Forgot Password */}
          <div className="flex flex-wrap items-center justify-between gap-3">

            <label className="flex items-center gap-2 text-[#163D2B]">
              <input
                type="checkbox"
                {...register("rememberMe")}
                className="size-5 accent-[#163D2B]"
              />
              Remember Me
            </label>

            <Link
              href="/forgot-password"
              className="font-medium text-[#3949AB] hover:underline"
            >
              Forgot Password
            </Link>

          </div>

          {/* Login Button */}
          <Button
            type="submit"
            className="h-16 w-full rounded-2xl bg-[#163D2B] text-lg font-semibold text-white hover:bg-[#20563D]"
          >
            Log In
          </Button>

          {/* Register Link */}
          <p className="pt-2 text-center text-[#163D2B]">
            {"Don't have an account?"}
            <Link
              href="/register"
              className="font-semibold text-[#3949AB] hover:underline"
            >
              Register here
            </Link>
          </p>

        </form>

      </div>

    </section>
  );
}