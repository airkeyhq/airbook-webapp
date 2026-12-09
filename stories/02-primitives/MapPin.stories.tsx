import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { MapPin } from '@/components/primitives/MapPin';

const meta: Meta<typeof MapPin> = {
  title: 'Primitives/MapPin',
  component: MapPin,
  tags: ['autodocs'],
  argTypes: {
    grabbing: { control: 'boolean' },
    pulse: { control: 'boolean' },
    color: { control: 'color' },
  },
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof MapPin>;

export const Default: Story = {
  args: {
    grabbing: false,
    color: '#2BB5FF',
  },
};

export const Pulsing: Story = {
  args: {
    grabbing: false,
    pulse: true,
    color: '#2BB5FF',
  },
};

export const Grabbing: Story = {
  args: {
    grabbing: true,
    color: '#2BB5FF',
  },
};

export const InteractiveGrabDrop: Story = {
  render: () => {
    const [grabbing, setGrabbing] = useState(false);
    return (
      <div
        onMouseDown={() => setGrabbing(true)}
        onMouseUp={() => setGrabbing(false)}
        onMouseLeave={() => setGrabbing(false)}
        className="p-10 rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex flex-col items-center gap-3 cursor-pointer select-none"
      >
        <MapPin grabbing={grabbing} />
        <span className="text-xs font-bold text-[var(--text-secondary)]">
          {grabbing ? 'Grabbing…' : 'Press & hold to grab'}
        </span>
      </div>
    );
  },
};
