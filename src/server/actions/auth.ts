"use server";

import { prisma } from "@/lib/prisma";
import { loginSchema, registerSchema } from "@/lib/validations/auth";
import { createClient } from "@/lib/supabase/server";
import { actionFailure, actionSuccess } from "@/types/safe-actions";

export async function signInAction(formData: FormData) {
  try {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const parse = loginSchema.safeParse({ email, password });
    if (!parse.success) {
      return actionFailure(
        parse.error.issues.map((e: { message: string }) => e.message).join(", "),
        "VALIDATION_ERROR"
      );
    }

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: parse.data.email,
      password: parse.data.password,
    });

    if (error) {
      return actionFailure(error.message, "AUTH_ERROR");
    }

    return actionSuccess({ userId: data.user.id });
  } catch (err) {
    return actionFailure(
      err instanceof Error ? err.message : "Login failed",
      "UNEXPECTED_ERROR"
    );
  }
}

export async function signUpAction(formData: FormData) {
  try {
    const raw = {
      firstName: formData.get("firstName") as string,
      lastName: formData.get("lastName") as string,
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      confirmPassword: formData.get("confirmPassword") as string,
      organizationName: formData.get("organizationName") as string,
      phone: formData.get("phone") as string,
      agreeToTerms: formData.get("agreeToTerms") === "on",
    };

    const parse = registerSchema.safeParse(raw);
    if (!parse.success) {
      return actionFailure(
        parse.error.issues.map((e: { message: string }) => e.message).join(", "),
        "VALIDATION_ERROR"
      );
    }

    const data = parse.data;
    const supabase = await createClient();

    // 1. Create Supabase user
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: {
          first_name: data.firstName,
          last_name: data.lastName,
        },
      },
    });

    if (authError || !authData.user) {
      return actionFailure(
        authError?.message ?? "Registration failed",
        "AUTH_ERROR"
      );
    }

    // 2. Create Organization
    const org = await prisma.organization.create({
      data: {
        name: data.organizationName,
        slug: data.organizationName
          .toLowerCase()
          .replace(/[^\w\s-]/g, "")
          .replace(/\s+/g, "-"),
        email: data.email,
        phone: data.phone || undefined,
        subscriptionStatus: "trial",
        trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      },
    });

    // 3. Create default role (Org Admin)
    const role = await prisma.role.create({
      data: {
        name: "Organization Admin",
        slug: "org_admin",
        description: "Full access to organization resources",
        permissions: ["*"],
      },
    });

    // 4. Create User record
    await prisma.user.create({
      data: {
        id: authData.user.id,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        status: "ACTIVE",
        emailVerified: false,
        organizationId: org.id,
        roleId: role.id,
      },
    });

    return actionSuccess({ userId: authData.user.id, orgId: org.id });
  } catch (err) {
    return actionFailure(
      err instanceof Error ? err.message : "Registration failed",
      "UNEXPECTED_ERROR"
    );
  }
}

export async function forgotPasswordAction(formData: FormData) {
  try {
    const email = formData.get("email") as string;
    if (!email || !email.includes("@")) {
      return actionFailure("Please enter a valid email", "VALIDATION_ERROR");
    }

    const supabase = await createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/reset-password`,
    });

    if (error) {
      return actionFailure(error.message, "AUTH_ERROR");
    }

    return actionSuccess(null, "Password reset email sent");
  } catch (err) {
    return actionFailure(
      err instanceof Error ? err.message : "Request failed",
      "UNEXPECTED_ERROR"
    );
  }
}
