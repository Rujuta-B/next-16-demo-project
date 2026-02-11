'use client';

import NextLink from 'next/link';
import { Button, type ButtonProps } from '@chakra-ui/react';

export default function LinkButton({ href, children, ...props }: ButtonProps & { href: string }) {
  return (
    <Button as={NextLink} href={href} {...props}>
      {children}
    </Button>
  );
}
