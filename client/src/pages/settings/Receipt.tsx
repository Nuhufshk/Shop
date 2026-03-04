import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function Receipt() {
  const [template, setTemplate] = useState('Simple');
  const [header, setHeader] = useState('');
  const [footer, setFooter] = useState('');
  const [printSize, setPrintSize] = useState('A4');

  return (
    <div className="container py-8">
      <h2 className="text-2xl font-bold mb-4">Receipt</h2>
      <div className="grid gap-4 max-w-2xl">
        <label className="space-y-1">
          <div className="text-sm font-medium">Receipt Template</div>
          <Input value={template} onChange={(e) => setTemplate(e.target.value)} />
        </label>

        <label className="space-y-1">
          <div className="text-sm font-medium">Header Message</div>
          <Textarea value={header} onChange={(e) => setHeader(e.target.value)} />
        </label>

        <label className="space-y-1">
          <div className="text-sm font-medium">Footer Message</div>
          <Textarea value={footer} onChange={(e) => setFooter(e.target.value)} />
        </label>

        <label className="space-y-1">
          <div className="text-sm font-medium">Print Size</div>
          <Input value={printSize} onChange={(e) => setPrintSize(e.target.value)} />
        </label>

        <div>
          <Button>Save Receipt</Button>
        </div>
      </div>
    </div>
  );
}
