"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function OrganizationSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Organization Details</CardTitle>
        <CardDescription>Manage your company profile and preferences.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="orgName">Organization Name</Label>
          <Input id="orgName" placeholder="Acme Inc." />
        </div>
        <div className="space-y-2">
          <Label htmlFor="orgEmail">Business Email</Label>
          <Input id="orgEmail" type="email" placeholder="info@company.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="orgPhone">Business Phone</Label>
          <Input id="orgPhone" placeholder="+1 555 000 0000" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="orgAddress">Address</Label>
          <Input id="orgAddress" placeholder="123 Business St" />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="orgCity">City</Label>
            <Input id="orgCity" placeholder="New York" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="orgState">State</Label>
            <Input id="orgState" placeholder="NY" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="orgCountry">Country</Label>
            <Input id="orgCountry" placeholder="USA" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="currency">Currency</Label>
            <Input id="currency" placeholder="USD" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="timezone">Timezone</Label>
            <Input id="timezone" placeholder="UTC" />
          </div>
        </div>
        <Button>Save Organization</Button>
      </CardContent>
    </Card>
  );
}
