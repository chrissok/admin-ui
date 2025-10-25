'use client';

import React from 'react';
import Link from 'next/link';
import Menu from 'antd/lib/menu';
import { Logo } from '../../../Logo/Logo';
import classes from './SideMenu.module.scss';
import { sideMenuItems } from './constants/SideMenuItems';

export default function SideMenu() {
  return (
    <div data-testid="SideMenu:wrapper" className={classes.container}>
      <div className={classes.logo}>
        <Link href="/organizations">
          <Logo />
        </Link>
      </div>
      <Menu mode="inline" data-testid="SideMenu:menu" className={classes['side-menu']}>
        {sideMenuItems.map((item, index) => (
          <Menu.Item key={item.label} data-testid={`SideMenu:item:${index}`}>
            <Link className={classes.labelContainer} href={item.path}>
              {item.Icon && (
                <div className={classes.icon}>
                  <item.Icon />
                </div>
              )}
              <div className={classes.label}>{item.label}</div>
            </Link>
          </Menu.Item>
        ))}
      </Menu>
    </div>
  );
}
