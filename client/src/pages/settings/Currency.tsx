import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function Currency() {
  const [currency, setCurrency] = useState('GHS');
  const [dateFormat, setDateFormat] = useState('YYYY-MM-DD');
  const [timeZone, setTimeZone] = useState('GMT');

  return (
    <div className="container py-8">
      <h2 className="text-2xl font-bold mb-4">Currency & Locale</h2>
      <div className="grid gap-4 max-w-2xl">
        <label className="space-y-1">
          <div className="text-sm font-medium">Currency</div>
          <div className="text-sm">{currency} (GHS 🇬🇭 default)</div>
        </label>

        <label className="space-y-1">
          <div className="text-sm font-medium">Date Format</div>
          <div className="text-sm">{dateFormat}</div>
        </label>

        <label className="space-y-1">
          <div className="text-sm font-medium">Time Zone</div>
          <div className="text-sm">{timeZone}</div>
        </label>

        <div>
          <Button>Save Locale</Button>
        </div>
      </div>
    </div>
  );
}
