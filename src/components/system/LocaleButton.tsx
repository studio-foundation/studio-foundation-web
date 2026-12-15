'use client';

import { Button, type ButtonProps } from '@arianeguay/design-system';
import { Link } from '@/i18n/navigation';

// The design system is a client module, so a server page cannot hand it Link itself.
export default function LocaleButton(props: Omit<ButtonProps, 'LinkComponent'>) {
  return <Button {...props} LinkComponent={Link} />;
}
