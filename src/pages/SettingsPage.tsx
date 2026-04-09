import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bell, Lock, Shield, Globe, Mail } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">System Settings</h1>
        <p className="text-gray-500">Manage your admin profile and platform configurations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-1">
          <h3 className="font-semibold text-gray-900">Admin Profile</h3>
          <p className="text-sm text-gray-500">Update your personal information and profile picture.</p>
        </div>
        <Card className="md:col-span-2 border-none shadow-sm">
          <CardContent className="p-6 space-y-6">
            <div className="flex items-center gap-6">
              <Avatar className="h-20 w-20 border-4 border-gray-50">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <Button variant="outline" className="rounded-xl">Change Avatar</Button>
                <p className="text-xs text-gray-400">JPG, GIF or PNG. Max size of 800K</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Full Name</label>
                <Input defaultValue="Admin User" className="rounded-xl" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Email Address</label>
                <Input defaultValue="admin@aesthetic.ai" className="rounded-xl" />
              </div>
            </div>
            <Button className="bg-black text-white rounded-xl">Save Changes</Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-gray-100">
        <div className="space-y-1">
          <h3 className="font-semibold text-gray-900">Platform Fees</h3>
          <p className="text-sm text-gray-500">Configure global platform commission rates.</p>
        </div>
        <Card className="md:col-span-2 border-none shadow-sm">
          <CardContent className="p-6 space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Global Platform Fee (%)</label>
              <div className="flex gap-4">
                <Input type="number" defaultValue="18" className="rounded-xl w-32" />
                <Button variant="outline" className="rounded-xl">Update Rate</Button>
              </div>
              <p className="text-xs text-amber-600 font-medium">Changing this will affect all future treatments assigned by doctors.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-gray-100">
        <div className="space-y-1">
          <h3 className="font-semibold text-gray-900">Security</h3>
          <p className="text-sm text-gray-500">Manage password and authentication settings.</p>
        </div>
        <Card className="md:col-span-2 border-none shadow-sm">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm font-semibold">Two-Factor Authentication</p>
                  <p className="text-xs text-gray-500">Add an extra layer of security to your account</p>
                </div>
              </div>
              <Button variant="outline" className="rounded-xl">Enable</Button>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm font-semibold">Change Password</p>
                  <p className="text-xs text-gray-500">Last changed 3 months ago</p>
                </div>
              </div>
              <Button variant="outline" className="rounded-xl">Update</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
