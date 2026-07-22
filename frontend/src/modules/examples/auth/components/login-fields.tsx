import Link from "next/link";

import { Button, Input, Label } from "@/shared/components/ui";

export function LoginFields({ onSubmit }: { onSubmit: (event: React.FormEvent<HTMLFormElement>) => void }) {
  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <div className="space-y-2">
        <Label htmlFor="auth-email">Email</Label>
        <Input id="auth-email" type="email" required placeholder="team@signal.app" defaultValue="ops@signal.app" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="auth-password">Password</Label>
        <Input id="auth-password" type="password" required defaultValue="password" />
      </div>
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="text-ui-muted-foreground">Remember this device</span>
        <Link href="/auth?mode=forgot" className="font-medium text-ui-foreground">
          Forgot password?
        </Link>
      </div>
      <Button fullWidth type="submit">
        Sign in
      </Button>
    </form>
  );
}
