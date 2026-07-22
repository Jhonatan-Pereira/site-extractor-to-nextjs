import Link from "next/link";

import { Button, Input, Label } from "@/shared/components/ui";

export function ForgotFields({ onSubmit }: { onSubmit: (event: React.FormEvent<HTMLFormElement>) => void }) {
  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <div className="space-y-2">
        <Label htmlFor="forgot-email">Email</Label>
        <Input id="forgot-email" type="email" required placeholder="team@signal.app" />
      </div>
      <Button fullWidth type="submit">
        Send recovery link
      </Button>
      <p className="text-sm text-ui-muted-foreground">
        Remembered your password?{" "}
        <Link href="/auth?mode=login" className="font-medium text-ui-foreground">
          Back to sign in
        </Link>
      </p>
    </form>
  );
}
