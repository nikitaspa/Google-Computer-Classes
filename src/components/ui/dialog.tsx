import * as React from 'react';
import { Modal } from './modal';
import type { DialogProps } from './types';

export function Dialog(props: DialogProps) {
  return <Modal {...props} />;
}
