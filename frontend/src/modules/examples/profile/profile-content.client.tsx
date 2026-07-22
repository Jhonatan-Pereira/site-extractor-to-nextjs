"use client";

/**
 * Profile
 *
 * Replica: sites/signal-devops.dashboardpack.com/dashboard/settings/index.html (aba Profile)
 * Fidelidade: MEDIA
 * Adaptações: experiencia em primeira pessoa combinada com componentes existentes.
 */
import { Camera, Mail, UserRound } from "lucide-react";

import {
  Avatar,
  Button,
  Card,
  FormFooter,
  FormSection,
  FormTwoColumn,
  Input,
  Label,
  PageHeader,
  ProfileCard,
  Textarea,
} from "@/shared/components/ui";

export function ProfileContent() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile"
        description="Update your public profile and operational context."
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Profile" }]}
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
        <ProfileCard
          name="Aigars Silkalns"
          role="Founder at Colorlib"
          avatarFallback="AS"
          status={<span className="text-sm text-ui-muted-foreground">Building beautiful web templates.</span>}
          metrics={[
            { label: "Services", value: "14" },
            { label: "Alerts", value: "6" },
            { label: "SLA", value: "99%" },
          ]}
          action={<Button fullWidth>View public card</Button>}
        />

        <Card>
          <Card.Header>
            <Card.Title>Edit profile</Card.Title>
            <Card.Description>Matches the profile form pattern exposed in the Signal settings page.</Card.Description>
          </Card.Header>
          <Card.Content className="space-y-6">
            <div className="flex items-center gap-4">
              <Avatar size="lg" fallback="AS" />
              <div>
                <Button variant="outline" size="sm" leftIcon={<Camera className="size-4" />}>
                  Change avatar
                </Button>
                <p className="mt-1 text-xs text-ui-muted-foreground">JPG, PNG or GIF. Max 2MB.</p>
              </div>
            </div>

            <form className="space-y-6" onSubmit={(event) => event.preventDefault()}>
              <FormSection title="Identity" description="Public information shown across the workspace.">
                <FormTwoColumn>
                  <div className="space-y-2">
                    <Label htmlFor="profile-first-name">First name</Label>
                    <Input id="profile-first-name" defaultValue="Aigars" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="profile-last-name">Last name</Label>
                    <Input id="profile-last-name" defaultValue="Silkalns" />
                  </div>
                </FormTwoColumn>
                <div className="space-y-2">
                  <Label htmlFor="profile-email">Email</Label>
                  <Input id="profile-email" type="email" defaultValue="aigars@colorlib.com" />
                </div>
              </FormSection>

              <FormSection title="Biography" description="Short context for collaborators and responders.">
                <div className="space-y-2">
                  <Label htmlFor="profile-bio">Bio</Label>
                  <Textarea
                    id="profile-bio"
                    defaultValue="Founder at Colorlib. Building beautiful web templates."
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-ui-border p-4">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <UserRound className="size-4 text-ui-muted-foreground" />
                      Operational role
                    </div>
                    <p className="mt-2 text-sm text-ui-muted-foreground">Platform owner and design lead.</p>
                  </div>
                  <div className="rounded-xl border border-ui-border p-4">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <Mail className="size-4 text-ui-muted-foreground" />
                      Preferred contact
                    </div>
                    <p className="mt-2 text-sm text-ui-muted-foreground">Slack, email and incident paging.</p>
                  </div>
                </div>
              </FormSection>

              <FormFooter className="gap-3">
                <Button variant="ghost" type="button">
                  Cancel
                </Button>
                <Button type="submit">Save changes</Button>
              </FormFooter>
            </form>
          </Card.Content>
        </Card>
      </div>
    </div>
  );
}
