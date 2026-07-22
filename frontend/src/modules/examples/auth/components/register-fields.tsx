import Link from "next/link";

import { Button, Input, Label } from "@/shared/components/ui";

export function RegisterFields({ onSubmit }: { onSubmit: (event: React.FormEvent<HTMLFormElement>) => void }) {
  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <div className="space-y-2">
        <Label htmlFor="register-name">Full name</Label>
        <Input id="register-name" required placeholder="Morgan Rivera" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="register-email">Work email</Label>
        <Input id="register-email" type="email" required placeholder="morgan@signal.app" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="register-password">Password</Label>
        <Input id="register-password" type="password" required minLength={8} />
      </div>
      <Button fullWidth type="submit">
        Create account
      </Button>
      <p className="text-sm text-ui-muted-foreground">
        Already have access?{" "}
        <Link href="/auth?mode=login" className="font-medium text-ui-foreground">
          Sign in
        </Link>
      </p>
    </form>
  );
}
