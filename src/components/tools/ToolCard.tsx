'use client';
import React from 'react';
import Link from 'next/link';
import { Tool } from '@/types/tool';
import { Card } from '@/components/ui/Card';
import { getToolIcon } from '@/config/icons';
import { FavoriteButton } from '@/components/ui/FavoriteButton';

export interface ToolCardProps {
  /** Tool data to display */
  tool: Tool;
  /** Current locale for URL generation */
  locale: string;
  /** Optional additional CSS classes */
  className?: string;
  /** Localized content */
  localizedContent?: { title: string; description: string };
}

/**
 * ToolCard component displays a single PDF tool with icon, name, and description.
 * Includes hover effects and links to the tool page.
 */
export function ToolCard({ tool, locale, className = '', localizedContent }: ToolCardProps) {
  const toolUrl = `/${locale}/tools/${tool.slug}`;

  // Get a human-readable name from the tool ID
  // Use localized title if available, otherwise fallback to formatting the ID
  const toolName = localizedContent?.title || tool.id
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  // Generate a description from features
  // Use localized description (metaDescription) if available
  const description = localizedContent?.description || tool.features
    .slice(0, 3)
    .map(f => f.replace(/-/g, ' '))
    .join(', ');

  const IconComponent = getToolIcon(tool.icon);


  return (
    <Link
      href={toolUrl}
      className={`block focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--color-ring))] focus-visible:ring-offset-2 rounded-[var(--radius-lg)] group ${className}`}
      data-testid="tool-card"
    >
      <Card
        className="relative h-full border bg-card transition-colors hover:border-primary/45 hover:bg-muted"
        data-testid="tool-card-container"
      >
        <div className="absolute top-0 right-0 p-3 z-10">
          <FavoriteButton toolId={tool.id} size="sm" />
        </div>

        <div className="flex flex-col h-full">
          <div className="flex items-start gap-4 mb-4">
            {/* Tool Icon */}
            <div
              className="flex-shrink-0 size-10 rounded-lg bg-primary/10 flex items-center justify-center"
              data-testid="tool-card-icon"
              aria-hidden="true"
            >
              <IconComponent className="size-5 text-primary" data-icon={tool.icon} />
            </div>
          </div>

          {/* Tool Info */}
          <div className="flex-1 min-w-0">
            <h3
              className="text-base font-semibold text-[hsl(var(--color-card-foreground))] mb-1 group-hover:text-[hsl(var(--color-primary))] transition-colors"
              data-testid="tool-card-name"
            >
              {toolName}
            </h3>
            <p
              className="text-sm text-[hsl(var(--color-muted-foreground))] line-clamp-2 leading-relaxed"
              data-testid="tool-card-description"
            >
              {description}
            </p>
          </div>

        </div>
      </Card>
    </Link>
  );
}

export default ToolCard;
