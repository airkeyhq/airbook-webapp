import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect } from 'storybook/test';
import { AnalyticsCharts } from '@/components/AnalyticsCharts';

const meta = {
  component: AnalyticsCharts,
  args: {
    daily: [
      { date: '2026-12-07', revenue: 680, count: 7 },
      { date: '2026-12-08', revenue: 920, count: 10 },
      { date: '2026-12-10', revenue: 1240, count: 13 },
    ],
    specialists: [
      { staffId: 'stylist', staffName: 'Sarah Mitchell', grossRevenue: 1720 },
      { staffId: 'esthetician', staffName: 'Dennis Müller', grossRevenue: 1120 },
    ],
    language: 'en',
    labels: {
      revenue: 'Daily Revenue Trend',
      checkouts: 'Invoice Volume',
      specialistRevenue: 'Revenue by Specialist',
      specialistShare: 'Specialist Revenue Share',
      revenueMix: 'Specialist Revenue Mix',
      overview: 'Revenue & Invoice Overview',
      empty: 'No revenue in this date range',
    },
  },
} satisfies Meta<typeof AnalyticsCharts>;

export default meta;
type Story = StoryObj<typeof meta>;

export const StudioReports: Story = {
  play: async ({ canvas, userEvent }) => {
    const revenuePoint = canvas.getByRole('button', { name: 'Dec 7 · $680.00' });
    await userEvent.hover(revenuePoint);
    await expect(canvas.getByText('$680.00', { exact: true })).toBeVisible();
    await userEvent.click(revenuePoint);
    await userEvent.unhover(revenuePoint);
    await expect(revenuePoint).toHaveAttribute('aria-pressed', 'true');
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('button', { name: 'Dec 8 · $920.00' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect(revenuePoint).toHaveAttribute('aria-pressed', 'false');

    await expect(canvas.getByRole('heading', { name: 'Revenue by Specialist' })).toBeVisible();
    await expect(canvas.getByRole('heading', { name: 'Specialist Revenue Share' })).toBeVisible();
    const [, specialist] = canvas.getAllByRole('button', { name: /Dennis Müller/ });
    await userEvent.click(specialist);
    await expect(specialist).toHaveAttribute('aria-pressed', 'true');
    await expect(canvas.getAllByText('39.4%')).toHaveLength(3);
    await expect(canvas.getByRole('heading', { name: 'Specialist Revenue Mix' })).toBeVisible();
    await expect(canvas.getByRole('heading', { name: 'Revenue & Invoice Overview' })).toBeVisible();

    await userEvent.click(canvas.getByText('Daily Revenue Trend · Invoice Volume'));
    await expect(canvas.getByText('$0.00 · 0')).toBeVisible();
  },
};

export const Empty: Story = { args: { daily: [], specialists: [] } };
export const NoSpecialistRevenue: Story = { args: { specialists: [] } };
export const SpecialistRevenueOnly: Story = { args: { daily: [] } };
