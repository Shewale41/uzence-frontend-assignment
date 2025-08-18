import type { Meta, StoryObj } from '@storybook/react-vite';
import { DataTable } from './DataTable';

// Mock data for the stories
const demoData = [
  { id: 1, name: 'Alice', age: 24, country: 'USA' },
  { id: 2, name: 'Bob', age: 30, country: 'Canada' },
  { id: 3, name: 'Charlie', age: 28, country: 'UK' },
  { id: 4, name: 'Diana', age: 22, country: 'Germany' },
  { id: 5, name: 'Eva', age: 35, country: 'Japan' },
];

const demoColumns = [
  { key: 'id', title: 'ID' },
  { key: 'name', title: 'Name', sortable: true },
  { key: 'age', title: 'Age', sortable: true },
  { key: 'country', title: 'Country', sortable: true },
];

const meta: Meta<typeof DataTable> = {
  title: 'Components/DataTable',
  component: DataTable,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof DataTable>;

export const Default: Story = {
  args: {
    data: demoData,
    columns: demoColumns,
  },
};

export const Selectable: Story = {
  args: {
    data: demoData,
    columns: demoColumns,
    selectable: true,
  },
};

export const LoadingState: Story = {
  args: {
    data: [],
    columns: demoColumns,
    loading: true,
  },
};

export const EmptyState: Story = {
  args: {
    data: [],
    columns: demoColumns,
    loading: false,
  },
};