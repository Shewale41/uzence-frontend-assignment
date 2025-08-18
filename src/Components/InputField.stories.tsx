import type { Meta, StoryObj } from '@storybook/react-vite';
import { InputField } from './InputField';

const meta: Meta<typeof InputField> = {
  title: 'Components/InputField',
  component: InputField,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select', options: ['filled', 'outlined', 'ghost'] },
    },
    size: {
      control: { type: 'select', options: ['sm', 'md', 'lg'] },
    },
    type: {
      control: { type: 'select', options: ['text', 'password'] },
    },
  },
};

export default meta;

type Story = StoryObj<typeof InputField>;

export const Default: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email address',
    helperText: 'We will not share your email with anyone.',
  },
};

export const Filled: Story = {
  args: {
    label: 'Username',
    placeholder: 'Choose a username',
    variant: 'filled',
  },
};

export const Invalid: Story = {
  args: {
    label: 'Phone Number',
    placeholder: 'e.g., (123) 456-7890',
    invalid: true,
    errorMessage: 'This number format is not valid.',
  },
};

export const PasswordInput: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
  },
};

export const WithClearButton: Story = {
  args: {
    label: 'Search',
    placeholder: 'Search something',
    showClearButton: true,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Account Status',
    value: 'Read-only',
    disabled: true,
  },
};