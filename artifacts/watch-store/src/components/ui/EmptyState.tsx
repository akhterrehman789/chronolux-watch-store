import React from 'react';
import { Link } from 'wouter';
import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionText?: string;
  actionHref?: string;
}

const EmptyState = ({ icon: Icon, title, description, actionText = "Go to Shop", actionHref = "/shop" }: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center bg-card rounded-lg border border-border">
      <div className="w-16 h-16 bg-muted/30 text-muted-foreground rounded-full flex items-center justify-center mb-6">
        <Icon size={32} />
      </div>
      <h3 className="text-2xl font-display text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground max-w-md mx-auto mb-8">{description}</p>
      {actionText && actionHref && (
        <Link href={actionHref} className="btn-gold px-8 py-3 rounded-md font-medium inline-flex items-center justify-center">
          {actionText}
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
