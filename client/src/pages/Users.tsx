import { Button } from '@/components/ui/button';
import { Users as UsersIcon } from 'lucide-react';

/**
 * Design Philosophy: Modern Business Dashboard
 * - Clean card-based layout with teal accents
 * - Consistent spacing and typography hierarchy
 * - Placeholder for future user management features
 */
export default function Users() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="container py-8">
          <div className="flex items-center gap-3 mb-2">
            <UsersIcon className="text-teal-600" size={32} />
            <h1 className="text-3xl font-bold text-foreground">User Management</h1>
          </div>
          <p className="text-muted-foreground">Manage user accounts and permissions</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-12">
        <div className="grid gap-6">
          {/* Coming Soon Card */}
          <div className="bg-card rounded-lg border border-border p-8 text-center">
            <UsersIcon className="mx-auto mb-4 text-amber-500" size={48} />
            <h2 className="text-2xl font-semibold mb-2 text-foreground">User Management Coming Soon</h2>
            <p className="text-muted-foreground mb-6">
              This feature is currently under development. You'll be able to manage user accounts, 
              set permissions, and track user activity here.
            </p>
            <Button variant="outline" disabled>
              Feature Coming Soon
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
