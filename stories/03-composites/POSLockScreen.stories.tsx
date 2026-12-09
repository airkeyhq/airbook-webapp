import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { POSLockScreen } from '@/components/POSLockScreen';

const meta: Meta<typeof POSLockScreen> = {
  title: 'Composites/POSLockScreen',
  component: POSLockScreen,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof POSLockScreen>;

export const Default: Story = {
  render: () => <POSLockScreen />,
};
