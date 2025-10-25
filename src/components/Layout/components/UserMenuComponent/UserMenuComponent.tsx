import React from 'react';
import Dropdown from 'antd/lib/dropdown';

import UserOutlined from '@ant-design/icons/UserOutlined';
import { Button } from '@smartwyre/components/lib/Button/Button';

import items from './constants/UserMenuItems';

import styles from './UserMenuComponent.module.scss';

export const UserMenuComponent = () => {
  return (
    <Dropdown className={styles.userMemu} menu={{ items }} placement="bottomRight" arrow trigger={['click']}>
      <Button data-testid="UserMenuComponent:showUserMenu" styleType="PRIMARY" className={styles.avatarButtonLink}>
        <UserOutlined />
      </Button>
    </Dropdown>
  )
}
