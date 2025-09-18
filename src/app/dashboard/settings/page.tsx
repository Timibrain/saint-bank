'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function ProfileForm() {
    const { data: session, update } = useSession();
    const [name, setName] = useState(session?.user?.name || '');

    const handleProfileUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        const response = await fetch('/api/user/profile', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name }),
        });
        if (response.ok) {
            update({ name }); // Update the session with the new name
            alert("Profile updated!");
        } else {
            alert("Failed to update profile.");
        }
    };

    return (
        <form onSubmit={handleProfileUpdate} className="space-y-4">
            <div>
                <label>Email</label>
                <Input type="email" value={session?.user?.email || ''} disabled />
            </div>
            <div>
                <label>Full Name</label>
                <Input type="text" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <Button type="submit">Update Profile</Button>
        </form>
    );
}

function PasswordForm() {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');

    const handlePasswordChange = async (e: React.FormEvent) => {
        e.preventDefault();
        const response = await fetch('/api/user/password', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ currentPassword, newPassword }),
        });
        if (response.ok) {
            alert("Password updated successfully!");
            setCurrentPassword('');
            setNewPassword('');
        } else {
            const data = await response.json();
            alert(`Error: ${data.error}`);
        }
    };

    return (
        <form onSubmit={handlePasswordChange} className="space-y-4">
            <div>
                <label>Current Password</label>
                <Input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
            </div>
            <div>
                <label>New Password</label>
                <Input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
            </div>
            <Button type="submit">Change Password</Button>
        </form>
    );
}

export default function SettingsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Account Settings</CardTitle>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="profile" className="w-full">
                    <TabsList>
                        <TabsTrigger value="profile">Profile</TabsTrigger>
                        <TabsTrigger value="password">Password</TabsTrigger>
                    </TabsList>
                    <TabsContent value="profile">
                        <ProfileForm />
                    </TabsContent>
                    <TabsContent value="password">
                        <PasswordForm />
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}