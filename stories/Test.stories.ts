import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { fn } from 'storybook/test';

import { Test } from './Test';

const meta = {
  title: 'Example/Button',
  component: Test,
  parameters: {
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  // More on argTypes: https://storybook.js.org/docs/api/argtypes
  argTypes: {
    isChecked:{control:"boolean"},
    label:{control:"text"},
    onChange:{action:"changed"}
  },
  // Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#story-args
  args: { onClick: fn() },
} satisfies Meta<typeof Test>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    primary: false,
    label: 'Aceptar terminos',
    isChecked:false
  },
};


export const Seconday: Story = {
  args: {
    primary: true,
    label: 'Opción seleccionada',
    isChecked:true
  },
};
