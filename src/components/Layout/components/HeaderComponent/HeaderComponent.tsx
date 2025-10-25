'use client';

import React from 'react';
import Layout from 'antd/lib/layout';
import Row from 'antd/lib/row';
import Col from 'antd/lib/col';

import { UserMenuComponent } from '../UserMenuComponent/UserMenuComponent';
import styles from './HeaderComponent.module.scss';

const { Header } = Layout;

export const HeaderComponent = () => {
  return (
    <Header className={styles.header} data-testid="HeaderComponent:showHeader">
      <Row justify="end">
        <Col>
          <UserMenuComponent />
        </Col>
      </Row>
    </Header>
  )
}
