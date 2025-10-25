import React, { PropsWithChildren } from 'react';
import Layout from 'antd/lib/layout';
import { HeaderComponent } from './components/HeaderComponent/HeaderComponent';
import SideMenu from './components/SideMenu/SideMenu';
import classes from './LayoutComponent.module.scss';

const { Content, Sider } = Layout;

const LayoutComponent: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <body className={classes.mainBody}>
      <Layout className={classes.layoutWrapper} data-testid="LayoutComponent:renderLayout">
        <Sider breakpoint="lg" collapsedWidth="0" className={classes.side}>
          <SideMenu />
        </Sider>
        <Layout>
          <HeaderComponent />
          <Content className={classes.mainContent}>{children}</Content>
        </Layout>
      </Layout>
    </body>
  );
};

export default LayoutComponent;
