'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function TransferPage() {
    const [recipientEmail, setRecipientEmail] = useState('');
    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const router = useRouter();

    const handleTransfer = async () => {
        setIsSubmitting(true);
        setError('');

        const response = await fetch('/api/transfer', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                recipientEmail,
                amount: parseFloat(amount),
                description
            }),
        });

        const data = await response.json();

        if (response.ok) {
            alert("Transfer successful!");
            router.push('/dashboard/transactions');
        } else {
            setError(data.error || "Transfer failed.");
        }

        setIsSubmitting(false);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Send Money</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div>
                        <label>Recipient's Email</label>
                        <Input
                            type="email"
                            value={recipientEmail}
                            onChange={(e) => setRecipientEmail(e.target.value)}
                            placeholder="recipient@example.com"
                        />
                    </div>
                    <div>
                        <label>Amount</label>
                        <Input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="0.00"
                        />
                    </div>
                    <div>
                        <label>Description</label>
                        <Input
                            type="text"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="e.g., For lunch"
                        />
                    </div>
                    {error && <p className="text-sm text-red-600">{error}</p>}
                    <Button onClick={handleTransfer} disabled={isSubmitting}>
                        {isSubmitting ? "Sending..." : "Send Money"}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}