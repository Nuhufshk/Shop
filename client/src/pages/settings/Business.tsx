import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function Business() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [address, setAddress] = useState('');

  return (
    <div className="container py-8">
      <h2 className="text-2xl font-bold mb-4">Business</h2>
      <div className="grid gap-4 max-w-2xl">
        <label className="space-y-1">
          <div className="text-sm font-medium">Business Name</div>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </label>

        <label className="space-y-1">
          <div className="text-sm font-medium">Logo Upload</div>
          <Input type="file" />
        </label>

        <label className="space-y-1">
          <div className="text-sm font-medium">Contact Details</div>
          <Input value={contact} onChange={(e) => setContact(e.target.value)} />
        </label>

        <label className="space-y-1">
          <div className="text-sm font-medium">Business Address</div>
          <Input value={address} onChange={(e) => setAddress(e.target.value)} />
        </label>

        <div>
          <Button>Save Business</Button>
        </div>
      </div>
    </div>
  );
}
