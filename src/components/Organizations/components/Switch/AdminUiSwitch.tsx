import React from 'react';
import Switch from 'antd/lib/switch';
// eslint-disable-next-line no-restricted-imports
import { SwitchProps } from 'antd/lib';
import classes from './AdminUiSwitch.module.scss';

export const AdminUiSwitch = ({ ...props }: SwitchProps) => {
  return (
    <div className={classes.switch}>
      <Switch {...props} />
    </div>
  );
};
