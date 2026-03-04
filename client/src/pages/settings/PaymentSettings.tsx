import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function PaymentSettings() {
  const [cash, setCash] = useState(true);
  const [card, setCard] = useState(true);
  const [mobileMoney, setMobileMoney] = useState(false);
  const [credit, setCredit] = useState(false);

  return (
    <div className="container py-8">
      <h2 className="text-2xl font-bold mb-4">Payment Settings</h2>
      <div className="grid gap-4 max-w-2xl">
        <label className="flex items-center gap-2">
          <Checkbox checked={cash} onCheckedChange={(v) => setCash(Boolean(v))} />
          <span>Cash</span>
        </label>

        <label className="flex items-center gap-2">
          <Checkbox checked={card} onCheckedChange={(v) => setCard(Boolean(v))} />
          <span>Card</span>
        </label>

        <label className="flex items-center gap-2">
          <Checkbox checked={mobileMoney} onCheckedChange={(v) => setMobileMoney(Boolean(v))} />
          <span>Mobile Money</span>
        </label>

        <label className="flex items-center gap-2">
          <Checkbox checked={credit} onCheckedChange={(v) => setCredit(Boolean(v))} />
          <span>Credit</span>
        </label>

        <div>
          <Button>Save Payment Settings</Button>
        </div>
      </div>
    </div>
  );
}
