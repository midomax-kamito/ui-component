import type { StoryObj } from '@storybook/react';
import React from 'react';
/**
 * `Accordion` — panel gập/mở. Là component **controlled**: tự quản `open` và
 * truyền vào; ghép `Accordion.Header` + `Accordion.Body`.
 */
declare const meta: {
    title: string;
    component: React.FC<import("class-variance-authority").VariantProps<(props?: ({
        variant?: "default" | "success" | "error" | null | undefined;
        open?: boolean | null | undefined;
        asChild?: boolean | null | undefined;
    } & import("class-variance-authority/dist/types").ClassProp) | undefined) => string> & import(".").AccordionProps & {
        asChild?: boolean | undefined;
    }> & {
        Header: React.FC<import("./accordion-header").AccordionHeaderProps>;
        Body: React.FC<import("./accordion-body").AccordionBodyProps>;
    };
    parameters: {
        layout: string;
    };
    tags: string[];
    args: {
        open: false;
        children: null;
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
/** Bấm header để gập/mở. */
export declare const Default: Story;
/** Trạng thái vô hiệu hoá. */
export declare const Disabled: Story;
