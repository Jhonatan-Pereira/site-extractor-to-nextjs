"use client";

/**
 * Auth form
 *
 * Replica: sem equivalente direto no template - rota unica com modos login/register/forgot
 * Fidelidade: DEFAULT
 * Adaptações: submit apenas apresentacional.
 */
import Link from "next/link";

import { Card } from "@/shared/components/ui";

import { ForgotFields } from "./components/forgot-fields";
import { LoginFields } from "./components/login-fields";
import { RegisterFields } from "./components/register-fields";

type Mode = "login" | "register" | "forgot";

function copyForMode(mode: Mode) {
  if (mode === "register") {
    return {
      title: "Create your workspace access",
      description: "Provision a new operator account for the Signal dashboard demo.",
    };
  }
  if (mode === "forgot") {
    return {
      title: "Recover access",
      description: "Enter your email and we will send a recovery link.",
    };
  }
  return {
    title: "Welcome back",
    description: "Sign in to continue monitoring your environments.",
  };
}

export function AuthForm({ mode = "login" }: { mode?: Mode }) {
  const copy = copyForMode(mode);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.info(`[demo] auth submit ${mode}`);
  };

  return (
    <Card>
      <Card.Header>
        <Card.Title>{copy.title}</Card.Title>
        <Card.Description>{copy.description}</Card.Description>
      </Card.Header>
      <Card.Content className="space-y-5">
        {mode === "register" ? (
          <RegisterFields onSubmit={handleSubmit} />
        ) : mode === "forgot" ? (
          <ForgotFields onSubmit={handleSubmit} />
        ) : (
          <LoginFields onSubmit={handleSubmit} />
        )}
        {mode === "login" ? (
          <p className="text-sm text-ui-muted-foreground">
            Need an account?{" "}
            <Link href="/auth?mode=register" className="font-medium text-ui-foreground">
              Create one
            </Link>
          </p>
        ) : null}
      </Card.Content>
    </Card>
  );
}
