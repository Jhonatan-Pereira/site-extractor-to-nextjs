"use client";

/**
 * Settings
 *
 * Replica: sites/signal-devops.dashboardpack.com/dashboard/settings/index.html
 * Fidelidade: MEDIA
 * Adaptações: abas adicionais do minimo foram compostas com os primitives e composites existentes.
 */
import { useState } from "react";

import {
  Button,
  FormFooter,
  FormSection,
  FormTwoColumn,
  Input,
  Label,
  PageHeader,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
} from "@/shared/components/ui";

type SettingsTab = "account" | "security" | "notifications" | "appearance" | "billing";

export function SettingsContent() {
  const [tab, setTab] = useState<SettingsTab>("account");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Manage your account settings and preferences."
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Settings" }]}
      />

      <Tabs value={tab} onValueChange={(value) => setTab(value as SettingsTab)}>
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>

        <TabsContent value="account">
          <form className="space-y-6" onSubmit={(event) => event.preventDefault()}>
            <FormSection title="Profile" description="Update your personal information">
              <FormTwoColumn>
                <div className="space-y-2">
                  <Label htmlFor="settings-first-name">First name</Label>
                  <Input id="settings-first-name" defaultValue="Aigars" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="settings-last-name">Last name</Label>
                  <Input id="settings-last-name" defaultValue="Silkalns" />
                </div>
              </FormTwoColumn>
              <div className="space-y-2">
                <Label htmlFor="settings-email">Email</Label>
                <Input id="settings-email" type="email" defaultValue="aigars@colorlib.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="settings-bio">Bio</Label>
                <Textarea
                  id="settings-bio"
                  defaultValue="Founder at Colorlib. Building beautiful web templates."
                />
              </div>
            </FormSection>
            <FormFooter className="gap-3">
              <Button variant="ghost" type="button">
                Cancel
              </Button>
              <Button type="submit">Save changes</Button>
            </FormFooter>
          </form>
        </TabsContent>

        <TabsContent value="security">
          <form className="space-y-6" onSubmit={(event) => event.preventDefault()}>
            <FormSection title="Access protection" description="Rotate credentials and session policies.">
              <FormTwoColumn>
                <div className="space-y-2">
                  <Label htmlFor="security-password">New password</Label>
                  <Input id="security-password" type="password" defaultValue="********" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="security-confirm">Confirm password</Label>
                  <Input id="security-confirm" type="password" defaultValue="********" />
                </div>
              </FormTwoColumn>
              <div className="space-y-2">
                <Label htmlFor="security-window">Session timeout</Label>
                <Select defaultValue="30">
                  <SelectTrigger id="security-window">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 minutes</SelectItem>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="60">60 minutes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </FormSection>
            <FormFooter className="gap-3">
              <Button variant="ghost" type="button">
                Dismiss
              </Button>
              <Button type="submit">Update security</Button>
            </FormFooter>
          </form>
        </TabsContent>

        <TabsContent value="notifications">
          <form className="space-y-6" onSubmit={(event) => event.preventDefault()}>
            <FormSection title="Delivery rules" description="Choose what reaches your team inboxes.">
              <div className="grid grid-cols-1 gap-4">
                {[
                  "Critical incidents and paging",
                  "Daily deployment summaries",
                  "Weekly cost digest",
                  "Documentation updates",
                ].map((item) => (
                  <div key={item} className="rounded-xl border border-ui-border p-4 text-sm text-ui-muted-foreground">
                    {item}
                  </div>
                ))}
              </div>
            </FormSection>
            <FormFooter className="gap-3">
              <Button variant="ghost" type="button">
                Reset
              </Button>
              <Button type="submit">Save notification rules</Button>
            </FormFooter>
          </form>
        </TabsContent>

        <TabsContent value="appearance">
          <form className="space-y-6" onSubmit={(event) => event.preventDefault()}>
            <FormSection title="Workspace appearance" description="Static controls for the chosen light theme.">
              <FormTwoColumn>
                <div className="space-y-2">
                  <Label htmlFor="appearance-density">Density</Label>
                  <Select defaultValue="comfortable">
                    <SelectTrigger id="appearance-density">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="compact">Compact</SelectItem>
                      <SelectItem value="comfortable">Comfortable</SelectItem>
                      <SelectItem value="spacious">Spacious</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="appearance-preset">Color preset</Label>
                  <Select defaultValue="matrix">
                    <SelectTrigger id="appearance-preset">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="matrix">Matrix</SelectItem>
                      <SelectItem value="cyan">Cyan</SelectItem>
                      <SelectItem value="amber">Amber</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </FormTwoColumn>
            </FormSection>
            <FormFooter className="gap-3">
              <Button variant="ghost" type="button">
                Revert
              </Button>
              <Button type="submit">Apply preset</Button>
            </FormFooter>
          </form>
        </TabsContent>

        <TabsContent value="billing">
          <form className="space-y-6" onSubmit={(event) => event.preventDefault()}>
            <FormSection title="Billing contact" description="Presentation-only controls for invoicing workflows.">
              <FormTwoColumn>
                <div className="space-y-2">
                  <Label htmlFor="billing-company">Company</Label>
                  <Input id="billing-company" defaultValue="Signal Systems Ltd." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="billing-vat">VAT / Tax ID</Label>
                  <Input id="billing-vat" defaultValue="EU-93284723" />
                </div>
              </FormTwoColumn>
              <div className="space-y-2">
                <Label htmlFor="billing-notes">Notes</Label>
                <Textarea id="billing-notes" defaultValue="Invoices consolidated by environment and monthly usage." />
              </div>
            </FormSection>
            <FormFooter className="gap-3">
              <Button variant="ghost" type="button">
                Cancel
              </Button>
              <Button type="submit">Save billing info</Button>
            </FormFooter>
          </form>
        </TabsContent>
      </Tabs>
    </div>
  );
}
