import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function Tax() {
  const [vatEnabled, setVatEnabled] = useState(true);
  const [taxPercent, setTaxPercent] = useState(12);
  const [inclusive, setInclusive] = useState(true);

  return (
    <div className="container py-8">
      <h2 className="text-2xl font-bold mb-4">Tax</h2>
      <div className="grid gap-4 max-w-2xl">
        <label className="space-y-1">
          <div className="text-sm font-medium">VAT Setup</div>
          <div className="text-sm text-muted-foreground">{vatEnabled ? 'Enabled' : 'Disabled'}</div>
        </label>

        <label className="space-y-1">
          <div className="text-sm font-medium">Tax Percentage</div>
          <Input type="number" value={String(taxPercent)} onChange={(e) => setTaxPercent(Number(e.target.value))} />
        </label>

        <label className="space-y-1">
          <div className="text-sm font-medium">Mode</div>
          <div className="flex gap-2">
            <button className={`px-3 py-1 rounded ${inclusive ? 'bg-teal-600 text-white' : 'bg-card'}`} onClick={() => setInclusive(true)}>Inclusive</button>
            <button className={`px-3 py-1 rounded ${!inclusive ? 'bg-teal-600 text-white' : 'bg-card'}`} onClick={() => setInclusive(false)}>Exclusive</button>
          </div>
        </label>

        <div>
          <Button>Save Tax</Button>
        </div>
      </div>
    </div>
  );
}
