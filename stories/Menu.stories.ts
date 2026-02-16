import Menu from "../components/Menu";
import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta={
    component: Menu,
    title:"Menu"

}

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    primary: true,
    label: 'Button',
  },
};