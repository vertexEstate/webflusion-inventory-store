import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Project } from '../data/inventory';

interface BookTriggerProps {
  project?: Project;
  trigger: React.ReactNode;
  disabled?: boolean;
}

function BookTrigger({ project, trigger, disabled }: BookTriggerProps) {
  const navigate = useNavigate();

  if (disabled) {
    return <span className="pointer-events-none opacity-40">{trigger}</span>;
  }

  return (
    <span
      onClick={() => navigate(project ? `/project/${project.id}/book` : '/book')}
      className="cursor-pointer">
      {trigger}
    </span>
  );
}

interface BookWebsiteModalProps {
  project: Project;
  trigger: React.ReactNode;
}

export function BookWebsiteModal({ project, trigger }: BookWebsiteModalProps) {
  return <BookTrigger project={project} trigger={trigger} disabled={project.status === 'Sold'} />;
}

export function BookWebsiteButton({
  project,
  className = '',
  children,
}: {
  project: Project;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <BookTrigger
      project={project}
      disabled={project.status === 'Sold'}
      trigger={
        <button type="button" disabled={project.status === 'Sold'} className={className}>
          {children}
        </button>
      }
    />
  );
}

export function BookWebsiteLink({
  project,
  className = '',
  children,
}: {
  project: Project;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <BookTrigger
      project={project}
      disabled={project.status === 'Sold'}
      trigger={
        <span className={className} role="button" tabIndex={0}>
          {children}
        </span>
      }
    />
  );
}

export function GeneralBookModal({
  trigger,
  className = '',
}: {
  trigger?: React.ReactNode;
  className?: string;
}) {
  const defaultTrigger = (
    <button type="button" className={className}>
      Book a Website
    </button>
  );

  return <BookTrigger trigger={trigger ?? defaultTrigger} />;
}
