import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { AvatarUploadPill } from '@/components/primitives/AvatarUploadPill';

const meta: Meta<typeof AvatarUploadPill> = {
  title: 'Primitives/AvatarUploadPill',
  component: AvatarUploadPill,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof AvatarUploadPill>;

export const Default: Story = {
  args: {
    fallback: 'Q',
    label: 'Upload Logo',
  },
};
