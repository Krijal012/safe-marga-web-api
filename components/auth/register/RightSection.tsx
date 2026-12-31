"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  registerSchema,
  type RegisterFormValues,
} from "@/lib/schema/register-schema";

import { Button } from "@/components/ui/button";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  LockKeyhole,
  Eye,
  EyeOff,
} from "lucide-react";

export default function RightSection() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phoneNumber: "",
      location: "",
      password: "",
      confirmPassword: "",
    },
  });

  const router = useRouter();

  const onSubmit = (data: RegisterFormValues) => {
    console.log(data);

    toast.success(
      "Registration form validated successfully. Ready to send to backend!"
    );

    router.push("/login");
  };

  const onInvalid = () => {
    toast.error("Please correct the errors in your registration form.");
  }

  return (
    <section className="flex items-center justify-center bg-white px-6 py-10 md:px-12">

      <div className="w-full max-w-lg">

        {/* Logo */}
        <div className="mb-5 flex justify-center">
          <Image
            src="/images/logo.png"
            alt="SafeMarga Logo"
            width={150}
            height={120}
            className="object-contain"
          />
        </div>

        {/* Heading */}
        <div className="mb-5 text-center">
          <h2 className="text-3xl font-bold text-[#163D2B] md:text-4xl">
            Create your Account
          </h2>

          <p className="mt-1 text-sm text-[#163D2B] md:text-base">
            Join SafeMarga to monitor landslide risks and stay informed.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit, onInvalid)} className="space-y-3">

          {/* Full Name */}
          <div>
            <label className="mb-2 block font-medium text-[#163D2B]">
              Full Name
            </label>

            <div className="flex items-center gap-3 rounded-2xl border border-[#163D2B] px-5 py-3.5">
              <UserRound size={21} className="text-[#163D2B]" />

              <input
                type="text"
                placeholder="Enter your full name"
                {...register("fullName")}
                className="w-full bg-transparent outline-none placeholder:text-gray-400"
              />
            </div>

            {errors.fullName && (
              <p className="mt-1 text-sm text-red-600">
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block font-medium text-[#163D2B]">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-2xl border border-[#163D2B] px-5 py-3.5">
              <Mail size={21} className="text-[#163D2B]" />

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

          {/* Phone Number */}
          <div>
            <label className="mb-2 block font-medium text-[#163D2B]">
              Phone Number
            </label>

            <div className="flex items-center gap-3 rounded-2xl border border-[#163D2B] px-5 py-3.5">
              <Phone size={21} className="text-[#163D2B]" />

              <input
                type="tel"
                placeholder="Enter your phone number"
                {...register("phoneNumber")}
                className="w-full bg-transparent outline-none placeholder:text-gray-400"
              />
            </div>

            {errors.phoneNumber && (
              <p className="mt-1 text-sm text-red-600">
                {errors.phoneNumber.message}
              </p>
            )}
          </div>

          {/* Gender and Location */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

            {/* Gender */}
            <div>
              <label className="mb-2 block font-medium text-[#163D2B]">
                Gender
              </label>

              <div className="flex items-center gap-2 rounded-2xl border border-[#163D2B] px-4 py-3.5">
                <UserRound
                  size={20}
                  className="shrink-0 text-[#163D2B]"
                />

                <select
                  {...register("gender")}
                  defaultValue=""
                  className="w-full min-w-0 bg-transparent text-gray-500 outline-none"
                >
                  <option value="" disabled>
                    Select gender
                  </option>

                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                  <option value="prefer_not_to_say">
                    Prefer not to say
                  </option>
                </select>
              </div>

              {errors.gender && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.gender.message}
                </p>
              )}
            </div>

            {/* Location */}
            <div>
              <label className="mb-2 block font-medium text-[#163D2B]">
                Location
              </label>

              <div className="flex items-center gap-2 rounded-2xl border border-[#163D2B] px-4 py-3.5">
                <MapPin
                  size={20}
                  className="shrink-0 text-[#163D2B]"
                />

                <input
                  type="text"
                  placeholder="Enter your location"
                  {...register("location")}
                  className="w-full min-w-0 bg-transparent outline-none placeholder:text-gray-400"
                />
              </div>

              {errors.location && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.location.message}
                </p>
              )}
            </div>

          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block font-medium text-[#163D2B]">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-2xl border border-[#163D2B] px-5 py-3.5">
              <LockKeyhole size={21} className="text-[#163D2B]" />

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
                  <Eye size={21} />
                ) : (
                  <EyeOff size={21} />
                )}
              </button>
            </div>

            {errors.password && (
              <p className="mt-1 text-sm text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="mb-2 block font-medium text-[#163D2B]">
              Confirm Password
            </label>

            <div className="flex items-center gap-3 rounded-2xl border border-[#163D2B] px-5 py-3.5">
              <LockKeyhole size={21} className="text-[#163D2B]" />

              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                {...register("confirmPassword")}
                className="w-full bg-transparent outline-none placeholder:text-gray-400"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                className="text-[#163D2B]"
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
              >
                {showConfirmPassword ? (
                  <Eye size={21} />
                ) : (
                  <EyeOff size={21} />
                )}
              </button>
            </div>

            {errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-600">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Sign Up Button */}
          <Button
            type="submit"
            className="h-16 w-full rounded-2xl bg-[#163D2B] text-lg font-semibold text-white hover:bg-[#20563D]"
          >
            Sign Up
          </Button>

          {/* Login Link */}
          <p className="pt-1 text-center text-[#163D2B]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#3949AB] hover:underline"
            >
              Login here
            </Link>
          </p>

        </form>

      </div>

    </section>
  );
}